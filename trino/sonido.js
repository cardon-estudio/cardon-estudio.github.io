/* Trino · sonido: notas de ejemplo, piar de Pío y micrófono */
const Sonido = (() => {
  let ctx, tope, salida, flujo, fuente, analizador, buf, lazo = 0, ruido = 0.01, hist = [], pidiendo = 0;

  function listo() {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      tope = ctx.createDynamicsCompressor(); tope.threshold.value = -10; tope.ratio.value = 12; tope.connect(ctx.destination);
      nuevaSalida();
    }
    if (ctx.state !== 'running') ctx.resume().catch(() => {});
    return ctx;
  }
  function nuevaSalida() { salida = ctx.createGain(); salida.gain.value = 0.9; salida.connect(tope); }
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

  /* ---------- Voz de Pío: la del propio dispositivo, solo si habla español ---------- */
  const vozEs = () => { const v = window.speechSynthesis ? speechSynthesis.getVoices() : []; return v.find(x => /^es[-_]ES/i.test(x.lang)) || v.find(x => /^es/i.test(x.lang)); };
  vozEs(); // algunos navegadores cargan las voces al pedirlas por primera vez
  // Lee un texto y avisa al acabar. Devuelve cómo callarlo
  function decir(texto, fin = () => {}) {
    const v = App.estado.habla && vozEs(); let ya = false;
    const acaba = () => { if (!ya) { ya = true; clearTimeout(id); fin(); } };
    const id = setTimeout(acaba, v ? 2500 + texto.length * 110 : 700); // por si el navegador no avisa
    if (v) { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(texto); u.voice = v; u.lang = v.lang; u.pitch = 1.3; u.onend = u.onerror = acaba; decir.u = u; speechSynthesis.speak(u); }
    return () => { ya = true; clearTimeout(id); if (v) speechSynthesis.cancel(); };
  }

  /* ---------- Banda: batería, bajo y acordes ---------- */
  let soplo;
  function golpe(que, cuando, vol = 1) {
    const t = ctx.currentTime + .03 + cuando, g = ctx.createGain(); g.connect(salida);
    if (que === 'bombo') {
      const o = ctx.createOscillator(); o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(48, t + .11);
      g.gain.setValueAtTime(.55 * vol, t); g.gain.exponentialRampToValueAtTime(.001, t + .26); o.connect(g); o.start(t); o.stop(t + .28); return;
    }
    if (!soplo) { soplo = ctx.createBuffer(1, ctx.sampleRate * .4, ctx.sampleRate); const d = soplo.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    const b = ctx.createBufferSource(), f = ctx.createBiquadFilter(), hat = que === 'plato', dur = hat ? .05 : .16; b.buffer = soplo;
    f.type = hat ? 'highpass' : 'bandpass'; f.frequency.value = hat ? 7500 : 1900; f.Q.value = .7;
    g.gain.setValueAtTime((hat ? .09 : .32) * vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur); b.connect(f).connect(g); b.start(t); b.stop(t + dur + .02);
  }
  function tecla(midi, cuando, dur, tipo, vol, corte) {
    const t = ctx.currentTime + .03 + cuando, o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    o.type = tipo; o.frequency.value = Logica.aHz(midi); f.type = 'lowpass'; f.frequency.setValueAtTime(corte, t); f.frequency.exponentialRampToValueAtTime(corte * .5, t + dur);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .012); g.gain.setTargetAtTime(vol * .5, t + .02, .15); g.gain.setTargetAtTime(0, t + dur * .9, .04);
    o.connect(f).connect(g).connect(salida); o.start(t); o.stop(t + dur + .25);
  }
  const RITMOS = { // bombo, caja, plato (en pulsos), bajo, acorde
    synth: [4, [0, 1, 2, 3], [1, 3], [.5, 1.5, 2.5, 3.5], [0, .5, 1, 1.5, 2, 2.5, 3, 3.5], 'arpegio'],
    dembow: [4, [0, 1, 2, 3], [.75, 1.5, 2.75, 3.5], [.5, 1.5, 2.5, 3.5], [0, 1.5, 2, 3.5], 'golpes'],
    rock: [4, [0, 2, 2.5], [1, 3], [0, .5, 1, 1.5, 2, 2.5, 3, 3.5], [0, .5, 1, 1.5, 2, 2.5, 3, 3.5], 'rock'],
    funk: [4, [0, 1.5, 2], [1, 3], [0, .5, 1, 1.5, 2, 2.5, 3, 3.5], [0, .75, 1.5, 2.5, 3.25, 3.5], 'funk'],
    soul: [4, [0, 1.5, 2.5], [1, 3], [0, .5, 1, 1.5, 2, 2.5, 3, 3.5], [0, 1.5, 2.5], 'golpes'],
    disco: [4, [0, 1, 2, 3], [1, 3], [.5, 1.5, 2.5, 3.5], [0, .5, 1, 1.5, 2, 2.5, 3, 3.5], 'arpegio'],
    balada: [4, [0, 2.5], [2], [1, 3], [0, 2], 'arpegio'], vals: [3, [0], [], [1, 2], [0], 'vals'],
  };
  // Lista de sonidos de la banda: [segundo, función]. entera=false deja solo el ritmo, que no confunde al micrófono
  function banda(acordes, estilo, tonica, pulso, entera) {
    const [compas, bombo, caja, plato, bajo, modo] = RITMOS[estilo], E = [], pon = (p, f) => E.push([p * pulso, f]);
    const total = acordes.reduce((a, x) => a + x.d, 0), ini = acordes[0].d % compas; // si el primer acorde no llena el compás, es anacrusa
    for (let c = ini; c < total; c += compas) {
      for (const x of plato) if (c + x < total) pon(c + x, q => golpe('plato', q, entera ? 1 : 1.3));
      for (const x of caja) if (c + x < total) pon(c + x, q => golpe('caja', q, estilo === 'balada' ? .5 : entera ? 1 : .5));
      if (entera) for (const x of bombo) if (c + x < total) pon(c + x, q => golpe('bombo', q, estilo === 'balada' || estilo === 'vals' ? .5 : 1));
    }
    if (entera) {
      let p = 0;
      for (const a of acordes) {
        const r = tonica + a.r, B = 36 + ((r % 12) + 12 - 0) % 12, K = 55 + ((r - 55) % 12 + 12) % 12, tr = [K, K + (a.menor ? 3 : 4), K + 7], v = (n, at, d, t, vol, co) => pon(p + at, q => tecla(n, q, d * pulso, t, vol, co));
        for (let c = 0; c < a.d; c += compas) {
          for (const x of bajo) if (c + x < a.d) v(B, c + x, bajo.length > 4 ? .45 : 1.2, bajo.length > 4 ? 'sawtooth' : 'triangle', bajo.length > 4 ? .13 : .3, 480);
          const len = Math.min(compas, a.d - c);
          if (modo === 'arpegio') { for (let x = 0; x < len; x += .5) v([...tr, K + 12][(x * 2) % 4], c + x, .7, 'triangle', .1, 2600); for (const n of tr) v(n, c, len, 'sawtooth', .022, 900); }
          if (modo === 'golpes') for (const x of [.5, 1.5, 2.5, 3.5]) if (x < len) for (const n of tr) v(n + 12, c + x, .3, 'triangle', .06, 2400);
          // Funk: bajo que salta a la octava y golpes de metales con séptima
          if (modo === 'funk') { for (const x of [.75, 2.5]) if (x < len) v(B + 12, c + x, .2, 'sawtooth', .1, 900); for (const x of [.5, 1.75, 3.5]) if (x < len) for (const n of [...tr, K + 10]) v(n + 12, c + x, .22, 'sawtooth', .04, 3200); }
          if (modo === 'rock') for (let x = 0; x < len; x += .5) for (const n of [K - 12, K - 5, K]) v(n, c + x, .45, 'sawtooth', x % 2 ? .035 : .055, 1700);
          if (modo === 'vals') for (let x = 0; x < len; x += .5) v([...tr, K + 12, tr[2], tr[1]][(x * 2) % 6], c + x, .9, 'triangle', .11, 2200);
        }
        p += a.d;
      }
    }
    return E;
  }
  // Va programando los sonidos poco a poco para no ahogar a los móviles modestos
  function tocar(E, inicio) {
    E = [...E].sort((a, b) => a[0] - b[0]); let i = 0;
    const va = () => { const t = ctx.currentTime - inicio; while (i < E.length && E[i][0] < t + 1.2) { const q = E[i][0] - t - .03; if (q > -.1) E[i][1](q); i++; } if (i >= E.length) clearInterval(id); };
    const id = setInterval(va, 250); va(); return () => clearInterval(id);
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
  return { listo, callar, nota, banda, tocar, clic, piar, decir, abrirMicro, cerrarMicro, escuchar, parar, grabar,
    get habla() { return !!(App.estado.habla && vozEs()); }, get hayMicro() { return !!(flujo && flujo.active); }, get ahora() { return listo().currentTime; } };
})();
