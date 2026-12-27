/* Trino · lógica pura (sin pantalla ni micrófono): tono, puntuación y rachas */
const Logica = (() => {
  /* ---------- Notas ---------- */
  const NOMBRES = ['Do', 'Do♯', 'Re', 'Re♯', 'Mi', 'Fa', 'Fa♯', 'Sol', 'Sol♯', 'La', 'La♯', 'Si'];
  const aMidi = hz => 69 + 12 * Math.log2(hz / 440);
  const aHz = midi => 440 * 2 ** ((midi - 69) / 12);
  const nombre = midi => { const m = Math.round(midi); return NOMBRES[((m % 12) + 12) % 12]; };
  // Octava en notación española/francesa: La 3 = 440 Hz (un número menos que la inglesa)
  const nombreOctava = midi => nombre(midi) + ' ' + (Math.floor(Math.round(midi) / 12) - 2);
  // Distancia en semitonos a la nota, sin importar la octava (cada voz canta en la suya)
  const distancia = (midi, meta) => { const d = midi - meta; return d - 12 * Math.round(d / 12); };

  /* ---------- Detector de tono (algoritmo YIN) ---------- */
  function tono(buf, sr, minHz = 65, maxHz = 1100) {
    const maxTau = Math.min(Math.floor(sr / minHz), buf.length >> 1);
    const minTau = Math.max(2, Math.floor(sr / maxHz));
    const W = buf.length - maxTau;
    const d = new Float32Array(maxTau + 1);
    let suma = 0, mejor = -1;
    d[0] = 1;
    for (let tau = 1; tau <= maxTau; tau++) {
      let s = 0;
      for (let i = 0; i < W; i += 2) { const x = buf[i] - buf[i + tau]; s += x * x; }
      suma += s;
      d[tau] = suma ? s * tau / suma : 1;
    }
    for (let tau = minTau; tau < maxTau; tau++) {
      if (d[tau] < 0.15) {
        while (tau + 1 < maxTau && d[tau + 1] < d[tau]) tau++;
        mejor = tau; break;
      }
    }
    if (mejor < 0) return null;
    const a = d[mejor - 1], b = d[mejor], c = d[mejor + 1], q = a - 2 * b + c;
    return sr / (mejor + (q ? (a - c) / (2 * q) : 0));
  }
  const volumen = buf => { let s = 0; for (const x of buf) s += x * x; return Math.sqrt(s / buf.length); };

  /* ---------- Estadística ---------- */
  const media = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0;
  const mediana = a => { if (!a.length) return 0; const b = [...a].sort((x, y) => x - y); return b[b.length >> 1]; };
  const desvio = a => { const m = media(a); return Math.sqrt(media(a.map(x => (x - m) ** 2))); };

  /* ---------- Puntuar una melodía ----------
     notas: [{ini, dur, midi}] en segundos · muestras: [{t, midi|null}]
     Prueba varios retrasos: el micrófono y la persona siempre entran algo tarde. */
  const MARGEN = 0.6;
  function puntuarMelodia(notas, muestras) {
    let mejor = null;
    for (let lag = 0; lag <= 0.36; lag += 0.06) {
      const det = notas.map(n => {
        const v = muestras.filter(m => m.t >= n.ini + lag + n.dur * 0.12 && m.t < n.ini + lag + n.dur * 0.92);
        const con = v.filter(m => m.midi != null).map(m => distancia(m.midi, n.midi));
        const bien = con.filter(x => Math.abs(x) <= MARGEN).length;
        const frac = v.length ? bien / v.length : 0;
        return { frac: Math.min(1, frac / 0.65), error: con.length ? mediana(con) : null, cantada: con.length > v.length * 0.25 };
      });
      const puntos = media(det.map(x => x.frac));
      if (!mejor || puntos > mejor.puntos + 0.001) mejor = { puntos, det, lag };
    }
    return mejor;
  }

  /* ---------- Consejos: qué corregir según lo que se ha oído ---------- */
  function consejoMelodia(r) {
    const cant = r.det.filter(d => d.cantada);
    if (cant.length < r.det.length * 0.35) return 'Casi no te he oído. Acércate al micro y canta sin miedo, aquí nadie juzga.';
    if (r.puntos > 0.88) return '¡Clavado! Has seguido la melodía nota por nota.';
    const errs = cant.map(d => d.error), m = media(errs);
    const fallos = r.det.map((d, i) => ({ ...d, i })).filter(d => d.frac < 0.5);
    if (m < -0.35) return 'Te quedas un poco por debajo. Piensa cada nota desde arriba, como si te posaras en ella.';
    if (m > 0.35) return 'Te pasas un poco por arriba. Suelta el cuello y usa menos fuerza.';
    if (fallos.length && fallos.every(f => f.i >= r.det.length * 0.6)) return 'Empiezas bien y al final te descolocas. Suele ser falta de aire: respira hondo antes de entrar.';
    if (cant.length < r.det.length * 0.75) return 'Te saltas algunas notas. Une las sílabas, como si el aire no parara nunca.';
    if (r.puntos > 0.6) return 'Vas muy bien. Escucha otra vez las notas que saltan y repítelas despacio.';
    return 'Escucha el ejemplo otra vez y tararéalo por dentro antes de cantar. Cantar empieza en el oído.';
  }
  function consejoNota(errores, vols) {
    if (errores.length < 10) return 'Casi no te he oído. Acércate un poco más al micro y prueba con más voz.';
    const m = media(errores), s = desvio(errores), n = vols.length;
    const cae = n > 30 && media(vols.slice(-n / 4 | 0)) < 0.45 * media(vols.slice(n / 4 | 0, n / 2 | 0));
    if (Math.abs(m) < 0.2 && s < 0.3) return cae ? 'Muy afinado, pero te apagas al final. Guarda aire para los últimos segundos.' : 'Nota limpia y firme. Así se hace.';
    if (m < -0.3) return 'Tiendes a quedarte bajo. Sonríe un poco por dentro y piensa la nota más arriba.';
    if (m > 0.3) return 'Tiendes a subirte. Baja los hombros y suelta el aire con menos empuje.';
    if (s > 0.45) return 'La nota baila. Imagina que el aire sale por una pajita, siempre igual.';
    return 'Buena puntería. Ahora busca que entre directa, sin buscarla desde abajo.';
  }
  const estrellas = p => p >= 0.8 ? 3 : p >= 0.5 ? 2 : 1;

  /* ---------- Prueba de voz ----------
     F: por cada frase, sus lecturas [{midi|null, vol, suena}]. Orden: normal, pregunta, suave, fuerte, grave, aguda.
     La zona sale de la altura al hablar: es una orientación, no un diagnóstico. */
  const ZONAS = [[43.5, 'Muy grave', 'bajo'], [47, 'Grave', 'barítono'], [51.5, 'Media grave', 'tenor'], [54.5, 'Media', 'contralto'], [57.5, 'Media aguda', 'mezzosoprano'], [Infinity, 'Aguda', 'soprano']];
  const zona = m => ZONAS.findIndex(z => m < z[0]);
  const pct = (a, p) => { const b = [...a].sort((x, y) => x - y); return b[Math.min(b.length - 1, Math.floor(b.length * p))]; };
  function analizarVoz(F) {
    const T = F.map(f => f.filter(m => m.midi != null).map(m => m.midi)), habla = [...T[0], ...T[1]];
    if (habla.length < 15) return null;
    const todo = T.flat(), fuerza = f => mediana(f.filter(m => m.suena).map(m => m.vol)), s = fuerza(F[2]), g = fuerza(F[3]);
    return { habla: mediana(habla), lo: pct(todo, .03), hi: pct(todo, .97),
      melodia: T[1].length > 7 ? pct(T[1], .9) - pct(T[1], .1) : null, contraste: s && g ? 20 * Math.log10(g / s) : null };
  }

  /* ---------- Fechas y racha ---------- */
  const dia = (f = new Date()) => f.getFullYear() + '-' + String(f.getMonth() + 1).padStart(2, '0') + '-' + String(f.getDate()).padStart(2, '0');
  const num = s => { const [a, m, d] = s.split('-').map(Number); return Date.UTC(a, m - 1, d) / 864e5; };
  const mas = (s, n) => new Date((num(s) + n) * 864e5).toISOString().slice(0, 10);
  const MAX_PROT = 2;

  // Al abrir: si faltó algún día, gasta protectores; si no alcanzan, la racha vuelve a cero
  function revisarRacha(s, hoy = dia()) {
    if (!s.ultimo || !s.racha) return null;
    const faltan = num(hoy) - num(s.ultimo) - 1;
    if (faltan <= 0) return null;
    if (s.protectores >= faltan) {
      for (let i = 1; i <= faltan; i++) s.protegidos.push(mas(s.ultimo, i));
      s.protectores -= faltan; s.ultimo = mas(hoy, -1);
      return 'protegida';
    }
    s.racha = 0;
    return 'perdida';
  }
  // Al practicar: devuelve true si hoy suma un día nuevo
  function sumarDia(s, minutos, hoy = dia()) {
    revisarRacha(s, hoy);
    s.dias[hoy] = (s.dias[hoy] || 0) + minutos;
    if (s.ultimo && num(s.ultimo) >= num(hoy)) return false;
    s.racha++; s.ultimo = hoy; s.mejor = Math.max(s.mejor, s.racha);
    if (s.racha % 7 === 0) s.protectores = Math.min(MAX_PROT, s.protectores + 1);
    return true;
  }

  return { NOMBRES, aMidi, aHz, nombre, nombreOctava, distancia, tono, volumen, media, mediana, desvio, MARGEN,
    puntuarMelodia, consejoMelodia, consejoNota, estrellas, ZONAS, zona, analizarVoz, dia, num, mas, MAX_PROT, revisarRacha, sumarDia };
})();
if (typeof module !== 'undefined') module.exports = Logica;
