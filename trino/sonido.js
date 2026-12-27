/* Trino · sonido: notas de ejemplo, piar de Pío y micrófono */
const Sonido = (() => {
  let ctx, salida, flujo, fuente, analizador, buf, lazo = 0, ruido = 0.01, hist = [], pidiendo = 0;

  function listo() {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      nuevaSalida();
    }
    if (ctx.state !== 'running') ctx.resume().catch(() => {});
    return ctx;
  }
  function nuevaSalida() { salida = ctx.createGain(); salida.gain.value = 0.9; salida.connect(ctx.destination); }
  // Corta de golpe todo lo que hubiera programado
  function callar() { if (ctx) { salida.disconnect(); nuevaSalida(); } }

  // Nota con cuerpo de voz: se oye también en el altavoz pequeño del móvil
  function nota(midi, cuando = 0, dur = 1, vol = 0.3) {
    listo();
    const t = ctx.currentTime + 0.03 + cuando, f = Logica.aHz(midi);
    const g = ctx.createGain(), lp = ctx.createBiquadFilter();
    lp.type = 'lowpass'; lp.frequency.setValueAtTime(Math.min(f * 7, 4200), t); lp.frequency.exponentialRampToValueAtTime(Math.min(f * 4, 2600), t + dur);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.03);
    g.gain.setTargetAtTime(vol * 0.7, t + 0.06, 0.2);
    g.gain.setTargetAtTime(0, t + Math.max(0.08, dur - 0.08), 0.04);
    for (const [tipo, mul, v] of [['triangle', 1, 0.8], ['sawtooth', 1, 0.22], ['sine', 2, 0.18]]) {
      const o = ctx.createOscillator(), og = ctx.createGain();
      o.type = tipo; o.frequency.value = f * mul; og.gain.value = v;
      o.connect(og).connect(lp); o.start(t); o.stop(t + dur + 0.3);
    }
    lp.connect(g).connect(salida);
  }
  function clic(cuando = 0, fuerte = false) {
    listo();
    const t = ctx.currentTime + 0.03 + cuando, o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.value = fuerte ? 1500 : 1100;
    g.gain.setValueAtTime(0.16, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.06);
    o.connect(g).connect(salida); o.start(t); o.stop(t + 0.08);
  }
  // Pío pía: silbidos cortos que suben o bajan
  function piar(animo = 'bien') {
    if (!App.estado.sonidos) return;
    listo();
    const trinos = { bien: [[2300, 3100, 0], [2600, 3600, 0.11], [3000, 4100, 0.22]], casi: [[2500, 2100, 0], [2400, 2600, 0.14]], toque: [[2600, 3200, 0]] }[animo];
    for (const [a, b, d] of trinos) {
      const t = ctx.currentTime + 0.02 + d, o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.setValueAtTime(a, t); o.frequency.exponentialRampToValueAtTime(b, t + 0.07);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.09, t + 0.015); g.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
      o.connect(g).connect(salida); o.start(t); o.stop(t + 0.1);
    }
  }

  /* ---------- Micrófono ---------- */
  // Devuelve 'ok', 'denegado' o 'nohay'. Nada de lo que se oye sale del dispositivo.
  async function abrirMicro() {
    if (flujo && flujo.active) return 'ok';
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return 'nohay';
    listo();
    const turno = ++pidiendo;
    try { if (navigator.audioSession) navigator.audioSession.type = 'play-and-record'; } catch (e) {}
    try {
      // Sin filtros del sistema: deforman la voz cantada y engañan al detector
      const nuevo = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
      if (turno !== pidiendo) { nuevo.getTracks().forEach(p => p.stop()); return 'cancelado'; }
      flujo = nuevo;
      fuente = ctx.createMediaStreamSource(flujo);
      analizador = ctx.createAnalyser(); analizador.fftSize = 2048;
      buf = new Float32Array(analizador.fftSize);
      fuente.connect(analizador); ruido = 0.01;
      return 'ok';
    } catch (e) {
      return e.name === 'NotFoundError' ? 'nohay' : 'denegado';
    }
  }
  function cerrarMicro() {
    pidiendo++; parar();
    if (flujo) { fuente.disconnect(); flujo.getTracks().forEach(p => p.stop()); flujo = null; }
    try { if (navigator.audioSession) navigator.audioSession.type = 'auto'; } catch (e) {}
  }
  // Llama a cb({t, midi, vol, suena}) unas 30 veces por segundo
  function escuchar(cb) {
    parar(); hist = [];
    let antes = 0;
    const paso = ahora => {
      lazo = requestAnimationFrame(paso);
      if (ahora - antes < 30) return;
      antes = ahora;
      analizador.getFloatTimeDomainData(buf);
      const vol = Logica.volumen(buf);
      ruido = Math.min(vol, Math.min(0.02, ruido * 1.003 + 1e-6));
      const suena = vol > Math.max(0.006, ruido * 2.2);
      const hz = suena ? Logica.tono(buf, ctx.sampleRate) : null;
      // Mediana de las últimas lecturas: quita saltos de octava sueltos
      hist.push(hz ? Logica.aMidi(hz) : null); if (hist.length > 5) hist.shift();
      const v = hist.filter(x => x != null);
      cb({ t: ctx.currentTime, midi: hz && v.length >= 3 ? Logica.mediana(v) : null, vol, suena });
    };
    lazo = requestAnimationFrame(paso);
  }
  function parar() { cancelAnimationFrame(lazo); lazo = 0; }

  // Grabación local para que la persona se escuche
  function grabar() {
    if (!flujo || !window.MediaRecorder) return null;
    try {
      const r = new MediaRecorder(flujo), trozos = [];
      r.ondataavailable = e => e.data.size && trozos.push(e.data);
      r.start();
      return () => new Promise(ok => {
        if (r.state === 'inactive') return ok(null);
        r.onstop = () => ok(trozos.length ? new Blob(trozos, { type: r.mimeType }) : null);
        r.stop();
      });
    } catch (e) { return null; }
  }
  return { listo, callar, nota, clic, piar, abrirMicro, cerrarMicro, escuchar, parar, grabar,
    get hayMicro() { return !!(flujo && flujo.active); }, get ahora() { return listo().currentTime; } };
})();
