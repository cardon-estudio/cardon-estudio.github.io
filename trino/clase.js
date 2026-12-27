/* Trino · reproductor de clases: cada tipo de ejercicio y sus correcciones */
const Clase = (() => {
  const { $, hoja, guardar } = App, { icono, pio } = Dibujos, L = Logica, C = $('#clase');
  let limpiezas = [], actual = null, temporizador = 0, abierta = false;
  const alSalir = f => limpiezas.push(f);
  function limpiar() { limpiezas.splice(0).forEach(f => f()); Sonido.parar(); Sonido.callar(); clearTimeout(temporizador); }
  const luego = (f, s) => { const id = setTimeout(f, s * 1000); alSalir(() => clearTimeout(id)); };
  const coma = (n, d = 1) => n.toFixed(d).replace('.', ',');
  const raiz = () => App.estado.raiz;
  const lim = (x, a, b) => Math.max(a, Math.min(b, x));

  /* ---------- Marco ---------- */
  function marco(avance) {
    C.innerHTML = `<header><button class="redondo" id="cerrar" aria-label="Salir">${icono('x')}</button><div class="avance" role="progressbar" aria-label="Avance" aria-valuenow="${Math.round(avance * 100)}" aria-valuemin="0" aria-valuemax="100"><i style="transform:scaleX(${avance})"></i></div>${Sonido.hayMicro ? '<span class="vivo">Micro</span>' : ''}</header><div class="escena" tabindex="-1"></div><div class="pie"></div>`;
    $('#cerrar').onclick = salir;
    return $('.escena', C);
  }
  // Botones del pie: [texto, función, clase]
  function pie(...bs) {
    const p = $('.pie', C); p.className = 'pie' + (bs.length === 2 && bs[0][2] === 'gris' ? ' dos' : ''); p.innerHTML = '';
    for (const [t, f, c = ''] of bs) { const b = document.createElement('button'); b.className = 'boton ' + c; b.innerHTML = t; b.onclick = f; p.append(b); }
  }
  function mostrar() {
    abierta = true; C.hidden = false; $('#app').inert = true; document.body.style.overflow = 'hidden';
    try { history.pushState({ clase: 1 }, ''); } catch (e) {}
    navigator.wakeLock && navigator.wakeLock.request('screen').then(w => { if (abierta) actual && (actual.luz = w); else w.release(); }).catch(() => {});
  }
  function cerrar(desdeAtras) {
    if (!abierta) return;
    abierta = false; limpiar(); Sonido.cerrarMicro();
    if (actual && actual.luz) actual.luz.release();
    actual = null; C.hidden = true; C.className = ''; C.innerHTML = ''; $('#app').inert = false; document.body.style.overflow = '';
    if (!desdeAtras && history.state && history.state.clase) history.back();
    App.volver();
  }
  addEventListener('popstate', () => cerrar(true));
  function salir() {
    if (!actual || actual.i === 0 || actual.fin) return cerrar();
    hoja(`${pio('triste')}<h2 id="hoja-t">¿Lo dejamos aquí?</h2><p>Si sales ahora, esta clase no cuenta para la racha.</p><button class="boton" data-a="x">Seguir cantando</button><button class="boton texto" data-a="fuera">Salir</button>`, { fuera: () => cerrar() });
  }

  /* ---------- Abrir y avanzar ---------- */
  const USA_MICRO = ['nota', 'melodia', 'sirena', 'dinamica', 'aire', 'rango', 'voz', 'libre'];
  async function abrir(l) {
    actual = { ...l, i: 0, notas: [], ini: Date.now() };
    const mia = actual; Sonido.listo(); mostrar();
    if (l.pasos.some(p => USA_MICRO.includes(p.t) || p.voz)) {
      if (!App.estado.micro) return pedirMicro();
      marco(0);
      if (await Sonido.abrirMicro() !== 'ok') { if (actual === mia) pedirMicro(true); return; }
    }
    if (actual === mia) paso();
  }
  function pedirMicro(fallo) {
    const e = marco(0);
    e.innerHTML = `<div class="medio">${pio(fallo ? 'triste' : 'canta')}<h2>${fallo ? 'No puedo oírte' : 'Déjame oírte'}</h2>
      <p class="suave">${fallo ? 'El navegador no me deja usar el micrófono. Abre Trino en Safari o Chrome y permite el micro en los ajustes de la página. Mientras, puedes practicar y puntuarte tú.' : 'Con el micrófono te digo si te quedas alto o bajo. Tu voz se analiza aquí mismo y no sale de tu dispositivo.'}</p></div>`;
    pie([fallo ? 'Probar otra vez' : icono('micro') + 'Activar micrófono', async () => {
      const mia = actual, r = await Sonido.abrirMicro(); if (actual !== mia) return;
      if (r === 'ok') { App.estado.micro = true; guardar(); mia.ini = Date.now(); paso(); } else pedirMicro(true);
    }], ['Seguir sin micrófono', () => paso(), 'texto']);
  }
  function paso() {
    limpiar();
    const p = actual.pasos[actual.i];
    if (!p) return final();
    C.classList.remove('escenario'); const e = marco(actual.i / actual.pasos.length);
    PASOS[p.t](p, e);
    e.focus({ preventScroll: true });
  }
  const seguir = () => { Sonido.listo(); actual.i++; paso(); };
  // Corrección de Pío al terminar un ejercicio
  function correccion(puntos, texto, x = {}) {
    limpiar();
    if (puntos != null) actual.notas[actual.i] = Math.max(puntos, actual.notas[actual.i] || 0);
    const bien = puntos == null || puntos >= 0.5;
    const t = x.titulo || (puntos == null ? 'Hecho' : puntos >= 0.88 ? '¡Precioso!' : puntos >= 0.7 ? 'Muy bien' : puntos >= 0.5 ? 'Bien, vas cogiéndolo' : 'Casi. Vamos a corregirlo');
    Sonido.piar(bien ? 'bien' : 'casi');
    const p = $('.pie', C); p.className = 'vuelta' + (bien ? '' : ' casi'); p.setAttribute('role', 'status');
    p.innerHTML = `<div><div class="dice">${pio(puntos >= 0.88 ? 'fiesta' : 'canta')}<div><h3>${t}${x.nota ? ` · ${Math.round(puntos * 100)} %` : ''}</h3><p>${texto}</p></div></div><div class="fila2"></div><button class="boton sigue">Continuar</button></div>`;
    const f = $('.fila2', p), bot = (h, fn) => { const b = document.createElement('button'); b.className = 'boton gris'; b.innerHTML = h; b.onclick = fn; f.append(b); return b; };
    if (x.repetir) bot('Repetir', () => { Sonido.listo(); paso(); });
    if (x.audio) {
      const u = URL.createObjectURL(x.audio), a = new Audio(u);
      alSalir(() => { a.pause(); URL.revokeObjectURL(u); });
      bot(icono('altavoz') + 'Escucharme', () => { a.currentTime = 0; a.play().catch(() => {}); });
    }
    if (!f.children.length) f.remove();
    const c = $('.sigue', p); c.onclick = seguir; c.focus({ preventScroll: true });
  }
  // Sin micrófono, la persona se puntúa sola
  function autonota() {
    const m = $('.medio', C) || $('.escena', C);
    m.innerHTML = `${pio('normal')}<h2>¿Cómo te ha salido?</h2><div class="ops"><button class="op" data-p=".85">Bien, la clavé</button><button class="op" data-p=".6">A medias</button><button class="op" data-p=".35">Me ha costado</button></div>`;
    pie();
    m.onclick = e => { const b = e.target.closest('[data-p]'); if (b) correccion(+b.dataset.p, b.dataset.p > .7 ? 'Me fío de ti. Seguimos.' : 'Normal, la voz se entrena. Repítelo cuando quieras.', { titulo: 'Apuntado', repetir: true }); };
  }
  // Lienzo nítido que sigue el tamaño del campo
  function lienzo(campo, dibuja) {
    const c = document.createElement('canvas'); c.className = 'lienzo'; c.setAttribute('aria-hidden', 'true'); campo.append(c);
    const g = c.getContext('2d'); let id;
    const col = n => { campo.style.setProperty('outline-color', `var(${n})`); const v = getComputedStyle(campo).outlineColor; campo.style.removeProperty('outline-color'); return v; };
    const K = { tinta: col('--tinta'), bien: col('--bien'), sol: '#FFCC1F', oscuro: '#1C1B19', suave: col('--suave'), barra: matchMedia('(prefers-color-scheme: dark)').matches && document.documentElement.dataset.theme !== 'light' || document.documentElement.dataset.theme === 'dark' ? '#3B5568' : '#fff' };
    const f = () => {
      id = requestAnimationFrame(f);
      const r = Math.min(3, devicePixelRatio || 1), w = c.clientWidth, h = c.clientHeight;
      if (c.width !== Math.round(w * r) || c.height !== Math.round(h * r)) { c.width = Math.round(w * r); c.height = Math.round(h * r); }
      g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, w, h); dibuja(g, w, h, K);
    };
    id = requestAnimationFrame(f); alSalir(() => cancelAnimationFrame(id));
  }
  function trazo(g, pts, color, ancho = 6) {
    g.strokeStyle = color; g.lineWidth = ancho; g.lineCap = g.lineJoin = 'round'; g.beginPath();
    let sube = true; for (const p of pts) { if (!p) { sube = true; continue; } sube ? g.moveTo(...p) : g.lineTo(...p); sube = false; } g.stroke();
  }
  function cabeza(g, x, y) { // Pío en pequeño, volando sobre la melodía
    g.fillStyle = '#FFCC1F'; g.strokeStyle = '#1C1B19'; g.lineWidth = 2.5; g.beginPath(); g.arc(x, y, 13, 0, 7); g.fill(); g.stroke();
    g.fillStyle = '#E27A1C'; g.beginPath(); g.moveTo(x + 11, y - 4); g.lineTo(x + 22, y + 1); g.lineTo(x + 11, y + 6); g.fill();
    g.fillStyle = '#1C1B19'; g.beginPath(); g.arc(x + 4, y - 4, 2.6, 0, 7); g.fill();
  }

  /* ---------- Prueba de voz: Pío escucha seis frases ---------- */
  function pruebaVoz(e, fin, otra) {
    const F = FRASES.map(() => []), quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let k = 0, oye = false, nivel = 0, lleno = 0, hecho = false, calla = null, turno = 0;
    limpiar(); C.classList.add('oyendo'); alSalir(() => { C.classList.remove('oyendo'); turno++; calla && calla(); });
    e.innerHTML = `<p class="cuenta"></p><p class="frase"></p><p class="como"></p><div class="orbe">${pio('normal')}</div><p class="estado" role="status"></p>`;
    const estado = (t, c = '') => { const s = $('.estado', e); s.textContent = t; s.className = 'estado ' + c; };
    // El halo crece con el volumen de verdad: si no suenas, se queda quieto
    lienzo($('.orbe', e), (g, w, h) => {
      const t = quieto ? 0 : performance.now() / 1000, R = Math.min(w, h) * .29; nivel *= .9; g.translate(w / 2, h / 2);
      for (const [i, col] of [[2, 'rgba(143,208,245,.16)'], [1, 'rgba(143,208,245,.3)'], [0, oye || hecho ? '#8FD0F5' : '#3D6A86']]) {
        g.beginPath();
        for (let a = 0; a <= 72; a++) {
          const x = a / 72 * Math.PI * 2, r = R * (1 + i * (.06 + nivel * .34) + nivel * .12) + (quieto ? 0 : R * nivel * .13 * (Math.sin(x * 3 + t * 5 + i) + Math.sin(x * 5 - t * 4)));
          g.lineTo(Math.cos(x) * r, Math.sin(x) * r);
        }
        g.closePath(); g.fillStyle = col; g.fill();
      }
      if (lleno) { g.strokeStyle = '#FFCC1F'; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.arc(0, 0, R * .93, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * lleno); g.stroke(); }
    });
    function pide() {
      const mio = ++turno; oye = hecho = false; lleno = 0; F[k] = []; Sonido.parar(); calla && calla();
      $('.cuenta', e).textContent = `Frase ${k + 1} de ${FRASES.length}`; $('.frase', e).textContent = FRASES[k][0]; $('.como', e).textContent = FRASES[k][1];
      $('.avance i', C).style.transform = `scaleX(${k / FRASES.length})`; estado(Sonido.habla ? 'Pío te explica' : 'Prepárate');
      const abre = () => { if (mio !== turno) return; calla && calla(); calla = null; Sonido.piar('toque'); luego(() => { if (mio === turno) escucha(); }, .35); };
      pie(['Hablar ya', () => { abre(); }], ...(otra ? [[otra[0], otra[1], 'texto']] : []));
      calla = Sonido.decir((k ? '' : 'Lee cada frase en voz alta. ') + FRASES[k][1] + '.', abre);
    }
    function escucha() {
      if (oye) return; oye = true; estado('Te escucho', 'si');
      const ini = Sonido.ahora; let voz = 0, ultima = 0, antes = ini, avisado = false;
      pie(['Repetir frase', pide, 'gris'], ['Ya la he dicho', () => listo()]);
      const listo = () => {
        if (!oye) return; if (voz < .4) return estado('Aún no te he oído. Acércate un poco', 'no');
        oye = false; hecho = true; lleno = 1; const mio = turno; Sonido.parar(); Sonido.piar('bien'); estado('Te he oído', 'si'); pie();
        luego(() => { if (mio !== turno) return; if (++k < FRASES.length) pide(); else acaba(); }, .9);
      };
      Sonido.escuchar(m => {
        const dt = Math.min(.1, m.t - antes); antes = m.t; nivel = Math.max(nivel, m.suena ? Math.min(1, Math.sqrt(m.vol) * 2.1) : 0);
        F[k].push({ midi: m.midi, vol: m.vol, suena: m.suena });
        if (m.suena) { voz += dt; ultima = m.t; lleno = Math.min(1, voz / 1.6); if (avisado) { avisado = false; estado('Te escucho', 'si'); } }
        if (voz >= .8 && m.t - ultima > 1.1 || m.t - ini > 14 && voz >= .8) listo();
        else if (!avisado && voz < .3 && m.t - ini > 6) { avisado = true; estado('No te oigo. Acércate un poco al micro', 'no'); }
      });
    }
    function acaba() {
      const v = L.analizarVoz(F); limpiar();
      if (!v) {
        e.innerHTML = `<div class="medio">${pio('triste')}<h2>No te he oído bien</h2><p>Busca un sitio sin ruido y habla a un palmo del móvil.</p></div>`;
        return pie(['Probar otra vez', () => pruebaVoz(e, fin, otra)], ...(otra ? [[otra[0], otra[1], 'texto']] : [['Dejarlo para luego', fin, 'texto']]));
      }
      const S = App.estado; S.voz = v; if (!S.rango) S.raiz = Math.round(lim(v.habla, 40, 62)); guardar(); Sonido.piar('bien');
      resultadoVoz(e, fin, () => pruebaVoz(e, fin, otra));
    }
    pide();
  }
  function resultadoVoz(e, fin, repite) {
    e.innerHTML = `<h2>Esta es tu voz</h2>${App.tuVoz(App.estado.voz)}<p class="nota-pie">Es una orientación a partir de cómo hablas. Para saber hasta dónde llegas cantando, usa «Mi rango» en Práctica.</p>`;
    const b = document.createElement('button'); b.className = 'oir'; b.innerHTML = icono('altavoz', 20) + 'Oír mi nota de partida'; b.onclick = () => { Sonido.listo(); Sonido.callar(); Sonido.nota(raiz(), 0, 1.6); }; $('.nota-pie', e).before(b);
    pie(['Continuar', fin], ['Repetir la prueba', repite, 'texto']); e.scrollTop = 0;
  }

  /* ---------- Ejercicios ---------- */
  const PASOS = {
    idea(p, e) {
      const d = p.dibujo === 'pio' ? pio('canta') : p.dibujo === 'boca' ? Dibujos.vocales() : Dibujos[p.dibujo]();
      e.innerHTML = `<div class="medio">${d}<h2>${p.titulo}</h2><p class="suave">${p.texto}</p>${p.puntos ? `<ul class="puntos">${p.puntos.map(x => `<li>${icono('ok')}${x}</li>`).join('')}</ul>` : ''}</div>`;
      pie(['Continuar', seguir]);
      if (!Sonido.habla) return;
      const b = document.createElement('button'); b.className = 'oir'; let calla = null; $('.medio', e).append(b);
      const pon = () => { b.innerHTML = icono('altavoz', 20) + (calla ? 'Parar' : 'Que me lo lea Pío'); }; pon();
      b.onclick = () => { if (calla) { calla(); calla = null; } else calla = Sonido.decir([p.titulo, p.texto, ...(p.puntos || [])].join('. '), () => { calla = null; pon(); }); pon(); };
      alSalir(() => calla && calla());
    },

    voz(p, e) {
      const S = App.estado;
      if (S.voz) return resultadoVoz(e, seguir, () => Sonido.hayMicro ? pruebaVoz(e, seguir) : pedirMicro());
      if (Sonido.hayMicro) return pruebaVoz(e, seguir);
      e.innerHTML = `<div class="medio">${pio('normal')}<h2>¿Cómo es tu voz al hablar?</h2><p class="suave">Sin micrófono no puedo oírla, así que elige tú. Podrás hacer la prueba más adelante.</p><div class="ops"><button class="op" data-v="46">Grave</button><button class="op" data-v="52">Ni grave ni aguda</button><button class="op" data-v="57">Aguda</button></div></div>`;
      e.onclick = ev => { const b = ev.target.closest('[data-v]'); if (b) { S.raiz = +b.dataset.v; guardar(); e.onclick = null; seguir(); } };
    },

    boca(p, e) {
      e.innerHTML = `<h2>${p.titulo}</h2><p>${p.guia}</p><div class="medio"><svg class="dib" viewBox="0 5 200 185" aria-hidden="true"></svg><p class="pista" aria-live="polite">${p.voz && Sonido.hayMicro ? 'Empieza cuando quieras' : 'Imita la boca'}</p><p class="grande">${p.seg}</p><div class="barrita"><i></i></div></div>`;
      alSalir(Dibujos.animarBoca($('svg.dib', e), p.poses, p.ritmo));
      const oye = p.voz && Sonido.hayMicro; let hecho = 0, antes = performance.now(), suena = false, ult = 0, id;
      if (oye) Sonido.escuchar(m => { if (m.suena) ult = performance.now(); const s = performance.now() - ult < 500; if (s !== suena) { suena = s; $('.pista', e).textContent = s ? 'Te oigo, sigue' : 'Sigue cuando quieras'; } });
      const tic = t => {
        id = requestAnimationFrame(tic); const d = Math.min(.2, Math.max(0, (t - antes) / 1000)); antes = t;
        if (!oye || suena) hecho += d;
        $('.grande', e).textContent = Math.max(0, Math.ceil(p.seg - hecho)); $('.barrita i', e).style.transform = `scaleX(${Math.min(1, hecho / p.seg)})`;
        if (hecho >= p.seg) correccion(null, 'Boca lista. Nota lo suelta que está ahora.');
      };
      id = requestAnimationFrame(tic); alSalir(() => cancelAnimationFrame(id));
      pie(['Saltar', seguir, 'texto']);
    },

    respira(p, e) {
      e.innerHTML = `<h2>Respira con Pío</h2><p>Coge aire por la nariz y suéltalo por la boca, como si soplaras una vela sin apagarla.</p><div class="medio"><div class="resp">${pio('normal')}</div><p class="pista" aria-live="polite">Prepárate</p><p class="grande" aria-hidden="true">&nbsp;</p></div>`;
      const r = $('.resp', e), F = [['Coge aire', 1.22], ['Aguanta', 1.22], ['Suelta', .92]]; let v = 0, f = 0;
      const fase = () => {
        if (f === 3) { f = 0; if (++v === p.veces) return correccion(null, 'Hombros quietos y aire abajo. Esa es la base de todo.'); }
        const s = p.ciclo[f]; r.style.setProperty('--d', s + 's'); r.style.transform = `scale(${F[f][1]})`;
        r.firstElementChild.style.setProperty('--pico', f === 2 ? .5 : 0); $('.pista', e).textContent = F[f][0];
        for (let k = 0; k < s; k++) luego(() => { $('.grande', e).textContent = s - k; }, k);
        f++; luego(fase, s);
      };
      luego(fase, 1.4); pie(['Saltar', seguir, 'texto']);
    },

    aire(p, e) {
      const mic = Sonido.hayMicro;
      e.innerHTML = `<h2>Aguanta la «sss»</h2><p>Coge aire abajo y suéltalo con una ese suave y siempre igual. Meta: ${p.meta} segundos.</p><div class="medio">${pio('canta')}<p class="grande">0,0</p><div class="barrita"><i></i></div><p class="pista" aria-live="polite">${mic ? 'Empieza cuando quieras' : ''}</p></div>`;
      const pinta = s => { $('.grande', e).textContent = coma(s); $('.barrita i', e).style.transform = `scaleX(${Math.min(1, s / p.meta)})`; };
      const fin = (s, vols) => {
        if (s > App.estado.aire) { App.estado.aire = s; guardar(); }
        const cv = vols && vols.length > 10 ? L.desvio(vols) / L.media(vols) : 0;
        correccion(Math.min(1, s / p.meta), `${coma(s)} segundos. ` + (s < p.meta * .5 ? 'Suelta menos aire al principio, como si lo ahorraras.' : cv > .5 ? 'Buen aguante. Ahora intenta que suene siempre igual de fuerte.' : 'Aire firme y regular. Perfecto.'), { repetir: true });
      };
      if (mic) {
        let ini = 0, ult = 0, vols = [];
        Sonido.escuchar(m => {
          if (m.suena) { if (!ini) { ini = m.t; vols = []; $('.pista', e).textContent = 'Sigue, sigue…'; } ult = m.t; vols.push(m.vol); }
          if (ini) { pinta(ult - ini); if (m.t - ult > .4) { if (ult - ini > 1.2) fin(ult - ini, vols); else { ini = 0; pinta(0); $('.pista', e).textContent = 'Empieza cuando quieras'; } } }
        });
        pie(['Saltar', seguir, 'texto']);
      } else {
        let ini, id; pie(['Empezar', () => {
          ini = performance.now(); const t = () => { pinta((performance.now() - ini) / 1000); id = requestAnimationFrame(t); }; t(); alSalir(() => cancelAnimationFrame(id));
          pie(['Me he quedado sin aire', () => fin((performance.now() - ini) / 1000)]);
        }]);
      }
    },

    nota(p, e) {
      const meta = raiz() + p.s, mic = Sonido.hayMicro;
      e.innerHTML = `<h2>Posa a Pío en el cable</h2><p>Escucha la nota y cántala con «${p.l}». Pío sube y baja con tu voz.</p><div class="campo"><div class="cable"><span>${L.nombre(meta)}</span></div><div class="vuela">${pio('normal')}</div></div><p class="pista" aria-live="polite"></p><div class="barrita"><i></i></div>`;
      const campo = $('.campo', e), v = $('.vuela', e), pj = $('.pio', v), pista = $('.pista', e); let dicho = 0;
      const di = (t, ya) => { if (t !== pista.textContent && (ya || performance.now() - dicho > 450)) { pista.textContent = t; dicho = performance.now(); } };
      v.style.transform = 'translateY(80px)';
      const tanda = () => {
        limpiar(); di('Escucha…', true); Sonido.nota(meta, 0, 1.6); pj.style.setProperty('--pico', .8); v.style.transform = 'none';
        $('.barrita i', e).style.transform = 'scaleX(0)'; campo.classList.remove('bien');
        luego(() => {
          pj.style.setProperty('--pico', 0); di('Tu turno', true); v.style.transform = 'translateY(80px)';
          if (!mic) { luego(autonota, p.seg + 1.5); return; }
          if (App.estado.cascos) Sonido.nota(meta, 0, p.seg + 12, .1);
          let ac = 0, ini = 0, antes = 0, errs = [], vols = [], d = null;
          Sonido.escuchar(m => {
            ini = ini || m.t; const dt = antes ? Math.min(.1, m.t - antes) : 0; antes = m.t;
            if (m.midi != null) {
              const x = L.distancia(m.midi, meta); d = d == null || Math.abs(x - d) > 3 ? x : d * .6 + x * .4; errs.push(x); vols.push(m.vol);
              const ok = Math.abs(d) <= .5; if (ok) ac += dt;
              v.style.transform = `translateY(${-lim(d, -5, 5) * 20}px)`; campo.classList.toggle('bien', ok); pj.style.setProperty('--pico', lim(m.vol * 9, .3, 1));
              di(ok ? '¡Ahí! Aguanta' : d < 0 ? 'Un poco más agudo ↑' : 'Un poco más grave ↓');
            } else { pj.style.setProperty('--pico', 0); campo.classList.remove('bien'); if (errs.length) di('Coge aire y sigue'); }
            $('.barrita i', e).style.transform = `scaleX(${Math.min(1, ac / p.seg)})`;
            if (ac >= p.seg || m.t - ini > p.seg + 14) {
              const dentro = errs.length ? errs.filter(x => Math.abs(x) <= .5).length / errs.length : 0;
              correccion(.6 * Math.min(1, ac / p.seg) + .4 * Math.min(1, dentro / .6), L.consejoNota(errs, vols), { repetir: true, nota: true });
            }
          });
        }, 1.85);
      };
      tanda(); pie([icono('altavoz') + 'Oír otra vez', () => { Sonido.listo(); tanda(); }, 'gris'], ['Saltar', seguir, 'texto']);
    },

    melodia(p, e) {
      const b = 60 / p.bpm, mic = Sonido.hayMicro, T = p.tema; let t0 = 0; const cuenta = (p.estilo === 'vals' ? 3 : T ? 4 : 3) * b, golpes = Math.round(cuenta / b);
      const N = p.notas.map(n => { const o = { ini: n.i != null ? n.i * b : t0, dur: n.d * b, midi: raiz() + n.s + (p.sube || 0), l: n.l.replace(/-$/, ''), une: /-$/.test(n.l), ok: 0, n: 0 }; t0 = o.ini + o.dur; return o; });
      const total = p.acordes ? Math.max(t0, p.acordes.reduce((s, x) => s + x.d, 0) * b) : t0, min = Math.min(...N.map(n => n.midi)) - 3, max = Math.max(...N.map(n => n.midi)) + 3;
      // Letra en líneas: corta en silencios o cuando la línea ya es larga
      const lineas = []; if (T && N.some(n => n.une)) N.forEach((n, i) => { const u = N[i - 1], g = lineas[lineas.length - 1]; if (!u || !u.une && (n.ini - u.ini - u.dur > .8 * b || g.length >= 6 && u.dur >= .95 * b || g.length > 11)) lineas.push([]); lineas[lineas.length - 1].push(n); });
      if (T) { C.classList.add('escenario'); C.style.setProperty('--f', T.fondo); C.style.setProperty('--a', T.acento); }
      e.innerHTML = `<h2>${p.titulo}</h2>${p.guia ? `<p>${p.guia}</p>` : ''}<div class="campo"></div>${lineas.length ? '<div class="letra" aria-hidden="true"><p></p><p></p></div>' : ''}<p class="pista" aria-live="polite">${T ? 'Escúchala o lánzate' : 'Primero escucha a Pío'}</p>`;
      let fase = 'quieto', ini = 0, M = [], vista = -1, seguidas = 0, juzgada = 0, dejar = null; const pista = $('.pista', e);
      const ahora = () => fase === 'quieto' ? (T ? 0 : -.4) : Sonido.ahora - ini;
      const pintaLetra = t => {
        let k = lineas.findIndex(l => t < l[l.length - 1].ini + l[l.length - 1].dur + .15); if (k < 0) k = lineas.length - 1;
        const [A, B] = $('.letra', e).children;
        if (k !== vista) { vista = k; [A, B].forEach((el, q) => { el.textContent = ''; for (const n of lineas[k + q] || []) { const s = document.createElement('span'); s.textContent = n.l; el.append(s, n.une ? '' : ' '); } }); }
        lineas[k].forEach((n, i) => { const c = fase !== 'quieto' && t >= n.ini ? (t < n.ini + n.dur ? 'ya' : 'fue') : ''; if (A.children[i].className !== c) A.children[i].className = c; });
      };
      lienzo($('.campo', e), (g, w, h, K) => {
        const t = ahora(), px = Math.max(64, Math.min(130, w / 5)) / Math.max(.45, b), X0 = w * .26, x = s => X0 + (s - t) * px, y = m => 26 + (max - m) / (max - min) * (h - (T ? 52 : 70));
        const tinta = T ? '#fff' : K.tinta;
        g.fillStyle = tinta; g.globalAlpha = .18; g.fillRect(X0 - 1, 0, 2, h);
        if (T) { g.globalAlpha = .07; for (let m = Math.ceil(min); m <= max; m += 2) g.fillRect(0, y(m), w, 1); }
        g.globalAlpha = 1; g.font = '650 17px -apple-system,system-ui,sans-serif'; g.textAlign = 'left'; g.textBaseline = 'middle';
        for (const n of N) {
          const a = x(n.ini), an = Math.max(12, n.dur * px - 5), al = T ? 26 : 22; if (a > w || a + an < 0) continue;
          const toca = fase !== 'quieto' && t >= n.ini && t < n.ini + n.dur, bien = fase === 'canta' && n.n > 2 && n.ok / n.n >= .5;
          g.beginPath(); g.roundRect(a, y(n.midi) - al / 2, an, al, al / 2);
          if (T) { g.globalAlpha = bien || toca ? 1 : .34; g.fillStyle = bien ? T.acento : '#fff'; } else g.fillStyle = bien || toca ? K.sol : K.barra;
          g.fill(); g.globalAlpha = 1;
          if (!lineas.length) { g.fillStyle = tinta; g.fillText(n.l, a + 4, y(n.midi) + 27); }
        }
        if (fase === 'canta') {
          let ult = null; const pts = [];
          for (let i = Math.max(0, M.length - 90); i < M.length; i++) {
            const m = M[i]; if (m.midi == null) { pts.push(null); continue; }
            const n = N.find(q => m.t < q.ini + q.dur) || N[N.length - 1], yy = y(lim(n.midi + L.distancia(m.midi, n.midi), min, max)); pts.push([x(m.t), yy]); ult = [yy, m.t];
          }
          trazo(g, pts, T ? '#fff' : K.bien, 5); if (ult && t - ult[1] < .3) cabeza(g, X0, ult[0]);
        } else if (fase === 'ejemplo') { const n = N.find(q => t < q.ini + q.dur) || N[N.length - 1]; cabeza(g, X0, y(n.midi)); }
        if (lineas.length) pintaLetra(t);
      });
      const musica = (vol, entera) => { const E = vol ? N.map(n => [n.ini, q => Sonido.nota(n.midi, q, n.dur * .96, vol)]) : []; if (p.acordes) E.push(...Sonido.banda(p.acordes, p.estilo, raiz() + (p.sube || 0), b, entera)); if (dejar) dejar(); dejar = Sonido.tocar(E, ini); };
      const botones = () => pie([icono('altavoz') + 'Escuchar', ejemplo, 'gris'], [mic ? icono('micro') + 'Cantar' : 'Cantar', canta]);
      function limpiarSonidos() { clearTimeout(temporizador); if (dejar) { dejar(); dejar = null; } Sonido.callar(); Sonido.parar(); }
      function ejemplo() {
        limpiarSonidos(); Sonido.listo(); fase = 'ejemplo'; vista = -1; ini = Sonido.ahora + .5; musica(.28, true); pista.textContent = 'Escucha y tararea por dentro';
        pie(['Cantar ya', canta]); temporizador = setTimeout(() => { limpiarSonidos(); fase = 'quieto'; vista = -1; pista.textContent = 'Ahora tú'; botones(); }, (total + .8) * 1000);
      }
      let para = null; alSalir(() => { if (para) para(); if (dejar) dejar(); });
      function canta() {
        limpiarSonidos(); Sonido.listo(); fase = 'canta'; vista = -1; M = []; seguidas = juzgada = 0; for (const n of N) n.ok = n.n = 0; ini = Sonido.ahora + cuenta + .1;
        for (let k = 0; k < golpes; k++) { Sonido.clic(.07 + k * b, k === 0); luego(() => { if (fase === 'canta') pista.textContent = String(golpes - k); }, .1 + k * b); } Sonido.nota(N[0].midi, .07, b * 2, .2);
        const guia = App.estado.cascos || !mic; musica(guia ? .1 : 0, guia);
        pie(['Parar', () => { limpiarSonidos(); if (para) { para(); para = null; } fase = 'quieto'; vista = -1; pista.textContent = 'Cuando quieras'; botones(); }, 'gris']);
        const dice = setTimeout(() => { if (fase === 'canta') pista.textContent = '¡Canta!'; }, cuenta * 1000 + 80); alSalir(() => clearTimeout(dice));
        if (mic) {
          para = Sonido.grabar();
          Sonido.escuchar(m => {
            const t = m.t - ini; if (t < -.05) return; M.push({ t, midi: m.midi });
            const q = t - .12, n = N.find(z => q >= z.ini && q < z.ini + z.dur); if (n) { n.n++; if (m.midi != null && Math.abs(L.distancia(m.midi, n.midi)) <= L.MARGEN) n.ok++; }
            while (juzgada < N.length && q > N[juzgada].ini + N[juzgada].dur) { const z = N[juzgada++]; seguidas = z.n && z.ok / z.n >= .45 ? seguidas + 1 : 0; if (seguidas >= 4) pista.textContent = `${seguidas} notas seguidas`; else if (!seguidas) pista.textContent = '¡Canta!'; }
          });
        }
        temporizador = setTimeout(async () => {
          if (!mic) { limpiar(); C.classList.remove('escenario'); return autonota(); }
          Sonido.parar(); const mia = actual, i = mia.i, fin = para; para = null; const audio = fin ? await fin() : null;
          if (actual !== mia || mia.i !== i || !abierta) return;
          const r = L.puntuarMelodia(N, M); correccion(r.puntos, L.consejoMelodia(r), { repetir: true, audio, nota: true });
        }, (cuenta + total + .55) * 1000);
      }
      if (T) botones(); else pie([icono('altavoz') + 'Escuchar a Pío', ejemplo]);
    },

    sirena(p, e) {
      const mic = Sonido.hayMicro;
      e.innerHTML = `<h2>La sirena</h2><p>${p.como}</p>${mic ? '<div class="campo"></div><p class="pista" aria-live="polite">Empieza cuando quieras</p><div class="barrita"><i></i></div>' : `<div class="medio">${pio('canta')}</div>`}`;
      if (!mic) return pie(['Ya la he hecho', autonota]);
      const M = [], cont = {}; let mejor = 0, fin = false, ini = 0;
      lienzo($('.campo', e), (g, w, h, K) => {
        const t = Sonido.ahora, v = M.filter(m => m && t - m.t < 6), c = raiz() + 6, y = m => h / 2 - lim(m - c, -16, 16) / 16 * (h / 2 - 24), X = w * .8;
        trazo(g, v.map(m => m.midi == null ? null : [X - (t - m.t) * w / 7, y(m.midi)]), K.bien, 7);
        const u = v[v.length - 1]; if (u && u.midi != null) cabeza(g, X, y(u.midi));
      });
      const acabar = () => { if (fin) return; fin = true; const q = Math.min(1, mejor / p.meta); correccion(q, mejor < 2 ? 'Apenas se ha movido la nota. Imagina una ambulancia que se acerca y se aleja.' : q >= 1 ? `Has recorrido ${mejor} semitonos seguidos, sin escalones.` : `Has recorrido ${mejor} semitonos seguidos de ${p.meta}. Hazlo más suave y dejará de cortarse.`, { repetir: true }); };
      Sonido.escuchar(m => {
        M.push(m); ini = ini || m.t;
        if (m.midi != null) { const k = Math.round(m.midi); cont[k] = (cont[k] || 0) + 1; }
        let run = 0, max = 0; for (let k = 30; k < 100; k++) { run = cont[k] >= 2 ? run + 1 : 0; max = Math.max(max, run); }
        const n = Math.max(0, max - 1);
        if (n > mejor) { mejor = n; $('.pista', e).textContent = `${n} semitonos seguidos`; $('.barrita i', e).style.transform = `scaleX(${Math.min(1, n / p.meta)})`; if (n >= p.meta) luego(acabar, 1.2); }
        if (m.t - ini > 25) acabar();
      });
      pie(['Terminar', acabar, 'gris']);
    },

    dinamica(p, e) {
      const mic = Sonido.hayMicro;
      e.innerHTML = `<h2>La montaña</h2><p>Una sola nota con «a»: empieza suave, crece hasta la cima y vuelve a suave.</p><div class="campo"></div><p class="pista" aria-live="polite">${p.seg} segundos en un aire</p>`;
      let ini = 0, M = [], tope = .03;
      lienzo($('.campo', e), (g, w, h, K) => {
        const x = t => 20 + t / p.seg * (w - 40), y = v => h - 26 - v * (h - 80);
        g.fillStyle = K.barra; g.beginPath(); g.moveTo(x(0), y(0)); for (let k = 0; k <= 40; k++) g.lineTo(x(k / 40 * p.seg), y(.2 + .8 * Math.sin(Math.PI * k / 40))); g.lineTo(x(p.seg), y(0)); g.fill();
        if (!ini) return; const t = lim(Sonido.ahora - ini, 0, p.seg);
        if (mic) { trazo(g, M.map(m => [x(m.t), y(Math.min(1.1, m.v / tope))]), K.bien, 6); const u = M[M.length - 1]; if (u) cabeza(g, x(u.t), y(Math.min(1.1, u.v / tope))); }
        else cabeza(g, x(t), y(.2 + .8 * Math.sin(Math.PI * t / p.seg)));
      });
      const va = () => {
        Sonido.listo(); Sonido.nota(raiz() + 2, 0, 1, .22); pie(['Saltar', seguir, 'texto']); $('.pista', e).textContent = 'Coge aire…';
        luego(() => {
          ini = Sonido.ahora; $('.pista', e).textContent = 'Suave… y creciendo'; luego(() => { $('.pista', e).textContent = 'Y ahora baja'; }, p.seg / 2);
          let sv = 0;
          if (mic) Sonido.escuchar(m => { const t = m.t - ini; if (t < 0 || t > p.seg) return; sv = sv * .8 + m.vol * .2; tope = Math.max(tope, sv); M.push({ t, v: sv }); });
          luego(() => {
            if (!mic) return autonota();
            const a = M.map(m => m.v), o = M.map(m => Math.sin(Math.PI * m.t / p.seg)), ma = L.media(a), mo = L.media(o);
            const den = L.desvio(a) * L.desvio(o), r = den > 1e-9 ? L.media(a.map((v, i) => (v - ma) * (o[i] - mo))) / den : 0;
            const plano = L.desvio(a) / (ma || 1) < .2, callado = tope <= .03;
            const q = callado ? 0 : lim(plano ? .35 : r, .1, 1), k = a.indexOf(Math.max(...a)) / a.length;
            correccion(q, callado ? 'Casi no te he oído. Acércate y prueba con más voz.' : q > .75 ? 'Subes y bajas con control. El aire manda, no la garganta.' : plano ? 'Todo ha sonado igual de fuerte. Empieza casi en un susurro.' : k < .35 ? 'Has llegado a la cima muy pronto. Guarda aire para la mitad.' : k > .65 ? 'La cima llegó tarde. Empieza a bajar antes.' : 'La forma está, pero con saltos. Suelta el aire de manera continua.', { repetir: true, nota: true });
          }, p.seg);
        }, 1.5);
      };
      pie(['Empezar', va]);
    },

    oido(p, e) {
      let r = 0, ok = 0, sube, bloqueado = true;
      e.innerHTML = `<h2>¿Sube o baja?</h2><p>Suenan dos notas. ¿La segunda es más aguda o más grave?</p><div class="medio">${pio('canta')}<p class="pista" aria-live="polite"></p><div class="ops par"><button class="op" data-r="1">${icono('sube', 40)}Sube</button><button class="op" data-r="0">${icono('baja', 40)}Baja</button></div></div>`;
      let a, b; const suena = () => { Sonido.callar(); Sonido.listo(); Sonido.nota(a, 0, .8); Sonido.nota(b, .9, 1); };
      const ronda = () => {
        const s = p.saltos[Math.min(p.saltos.length - 1, Math.floor(r / p.n * p.saltos.length))]; sube = Math.random() < .5;
        a = raiz() + 4 + Math.floor(Math.random() * 6); b = a + (sube ? s : -s); $('.pista', e).textContent = `Pareja ${r + 1} de ${p.n}`;
        e.querySelectorAll('.op').forEach(x => x.classList.remove('si', 'no')); bloqueado = false; suena();
      };
      e.onclick = ev => {
        const o = ev.target.closest('.op'); if (!o || bloqueado) return; bloqueado = true; const bien = !!+o.dataset.r === sube;
        o.classList.add(bien ? 'si' : 'no'); $('.pista', e).textContent = bien ? 'Eso es' : sube ? 'Era hacia arriba' : 'Era hacia abajo'; if (bien) ok++; else suena(); r++;
        luego(() => r < p.n ? ronda() : correccion(ok / p.n, `Has acertado ${ok} de ${p.n}. ` + (ok / p.n > .8 ? 'Oído fino.' : 'Tararea las dos notas por lo bajo: se nota mucho más.'), { repetir: true }), bien ? .9 : 2.2);
      };
      luego(ronda, .4); pie([icono('altavoz') + 'Oír otra vez', () => { if (!bloqueado) suena(); }, 'gris']);
    },

    quiz(p, e) {
      const ops = p.ops.map((t, i) => [t, i]).sort(() => Math.random() - .5);
      e.innerHTML = `<div class="medio">${pio('normal')}<h2>${p.p}</h2><div class="ops">${ops.map(([t, i]) => `<button class="op" data-i="${i}">${t}</button>`).join('')}</div></div>`;
      e.onclick = ev => {
        const o = ev.target.closest('.op'); if (!o || o.disabled) return; const bien = o.dataset.i === '0';
        e.querySelectorAll('.op').forEach(b => { b.disabled = true; if (b.dataset.i === '0') b.classList.add('si'); }); if (!bien) o.classList.add('no');
        correccion(bien ? 1 : .4, p.porque, { titulo: bien ? 'Correcto' : 'No era esa' });
      };
    },

    rango(p, e) {
      if (!Sonido.hayMicro) return sinOido(e);
      let lo = null, hi = null, fase = 0;
      const F = [['Baja hasta tu nota más grave', 'Empieza cómodo y ve bajando con «aaa». Para antes de que raspe.'], ['Sube hasta tu nota más aguda', 'Con «uuu», ligero y sin empujar. Si aprieta, ya está.']];
      const ronda = () => {
        e.innerHTML = `<h2>${F[fase][0]}</h2><p>${F[fase][1]}</p><div class="medio">${pio('canta')}<p class="grande">–</p><p class="pista">Mantén cada nota medio segundo</p></div>`;
        let q = [];
        Sonido.escuchar(m => {
          if (m.midi == null) { q = []; return; }
          q.push(m); q = q.filter(x => m.t - x.t < .5); const ms = q.map(x => x.midi), n = L.mediana(ms);
          if (m.t - q[0].t > .38 && L.desvio(ms) < .5) { if (fase ? hi == null || n > hi : lo == null || n < lo) { fase ? hi = n : lo = n; $('.grande', e).textContent = L.nombreOctava(n); $('.pista', e).textContent = fase ? 'Tu aguda por ahora' : 'Tu grave por ahora'; } }
        });
        pie(['Esta es mi nota', () => {
          if ((fase ? hi : lo) == null) { $('.pista', e).textContent = 'Todavía no te he oído una nota firme'; return; }
          if (!fase) { fase = 1; Sonido.parar(); return ronda(); }
          if (hi - lo < 5) return correccion(null, 'He oído muy poca distancia entre tus notas. Repítelo sin prisa, empezando desde tu voz hablada.', { titulo: 'Probemos otra vez', repetir: true });
          App.estado.rango = [lo, hi]; App.estado.raiz = Math.round(lim(lo + (hi - lo) * .25, 40, 65)); guardar();
          correccion(null, `Vas de ${L.nombreOctava(lo)} a ${L.nombreOctava(hi)}. He ajustado los ejercicios a tu voz.`, { titulo: 'Tu rango', repetir: true });
        }]);
      };
      ronda();
    },

    libre(p, e) {
      if (!Sonido.hayMicro) return sinOido(e);
      e.innerHTML = `<h2>Afinador</h2><p>Canta lo que quieras y mira dónde caes.</p><p class="grande">–</p><p class="pista"></p><div class="campo"></div>`;
      const M = []; let c = raiz() + 5;
      lienzo($('.campo', e), (g, w, h, K) => {
        const t = Sonido.ahora, v = M.filter(m => t - m.t < 6), y = m => h / 2 - (m - c) * (h / 15), X = w * .8; g.font = '14px system-ui'; g.textBaseline = 'middle';
        for (let m = Math.ceil(c - 7); m <= c + 7; m++) { g.globalAlpha = .16; g.fillStyle = K.tinta; g.fillRect(46, y(m), w, 1); g.globalAlpha = .85; if (![1, 3, 6, 8, 10].includes(m % 12)) g.fillText(L.nombre(m), 12, y(m)); g.globalAlpha = 1; }
        trazo(g, v.map(m => m.midi == null ? null : [Math.max(46, X - (t - m.t) * w / 7), y(m.midi)]), K.bien, 6); const u = v[v.length - 1]; if (u && u.midi != null) cabeza(g, X, y(u.midi));
      });
      Sonido.escuchar(m => {
        M.push(m); if (M.length > 400) M.shift(); if (m.midi == null) return; if (Math.abs(m.midi - c) > 5) c += (m.midi - c) * .12;
        const d = Math.round((m.midi - Math.round(m.midi)) * 100); $('.grande', e).textContent = L.nombreOctava(m.midi); $('.pista', e).textContent = Math.abs(d) <= 12 ? 'Afinado' : d < 0 ? 'Un poco bajo' : 'Un poco alto';
      });
      pie(['Terminar', () => { (Date.now() - actual.ini) < 45e3 ? cerrar() : seguir(); }]);
    },
  };
  function sinOido(e) { e.innerHTML = `<div class="medio">${pio('triste')}<h2>Aquí necesito oírte</h2><p class="suave">Este ejercicio solo funciona con el micrófono activado.</p></div>`; pie(['Volver', () => cerrar()]); }

  /* ---------- Final de clase ---------- */
  function final() {
    const S = App.estado, n = actual.notas.filter(x => x != null), punt = n.length ? L.media(n) : 1, est = L.estrellas(punt);
    const min = Math.max(.5, Math.min(30, (Date.now() - actual.ini) / 60000)), gana = actual.leccion ? 10 + est * 5 : 5 + est * 2;
    const cancion = actual.id.startsWith('c-');
    if (actual.leccion || cancion) S.hechas[actual.id] = Math.max(S.hechas[actual.id] || 0, est);
    S.semillas += gana; const nuevo = L.sumarDia(S, min); guardar(); actual.fin = true; Sonido.cerrarMicro(); C.classList.remove('escenario');
    const e = marco(1); $('#cerrar').hidden = true;
    e.innerHTML = `<div class="medio"><div class="estrellas" role="img" aria-label="${est} de 3 estrellas">${App.estrellitas(est, 58)}</div>${pio('fiesta')}<h2>${actual.leccion ? 'Clase terminada' : cancion ? 'Canción terminada' : 'Práctica terminada'}</h2>
      <p class="suave">${est === 3 ? '«' + actual.nombre + '» te sale redonda.' : est === 2 ? 'Buen trabajo. Repítela otro día y vas a por la tercera estrella.' : 'La primera vez cuesta. Mañana tu voz ya lo recordará.'}</p>
      <p class="gana"><span>${icono('grano', 22)}${gana} semillas</span><span>${icono('onda', 22)}${min < 1 ? 'Menos de 1 min' : Math.round(min) + ' min'}</span></p></div>`;
    Sonido.piar('bien'); pie(['Continuar', () => nuevo ? pantallaRacha() : cerrar()]);
  }
  function pantallaRacha() {
    const S = App.estado, e = marco(1), hoy = L.dia(); $('#cerrar').hidden = true;
    const dl = (new Date().getDay() + 6) % 7, lunes = L.mas(hoy, -dl);
    e.innerHTML = `<div class="medio">${pio('fiesta')}<p class="grande" style="font-size:96px">${S.racha}</p><h2>${S.racha === 1 ? 'Primer día de racha' : 'días seguidos cantando'}</h2>
      <div class="semana">${'LMXJVSD'.split('').map((x, i) => { const k = L.mas(lunes, i); return `<div>${x}<i class="${S.dias[k] ? 'si' : ''}">${S.dias[k] ? icono('ok', 20) : ''}</i></div>`; }).join('')}</div>
      <p class="suave">${S.racha % 7 === 0 ? 'Semana completa. Tienes ' + S.protectores + (S.protectores === 1 ? ' protector' : ' protectores') + ' de racha.' : 'Vuelve mañana y la hacemos crecer.'}</p></div>`;
    pie(['Seguir', () => cerrar()]);
  }

  /* ---------- Bienvenida ---------- */
  function bienvenida() {
    const S = App.estado; C.hidden = false; C.className = 'inicio'; $('#app').inert = true;
    const ir = n => { S.bienvenida = n; guardar(); limpiar(); (P[n] || acabar)(); };
    const cab = (n, h) => { const e = marco(n / 4); $('#cerrar').hidden = true; e.innerHTML = h; e.focus({ preventScroll: true }); return e; };
    const elige = (e, f) => { e.onclick = ev => { const b = ev.target.closest('[data-v]'); if (b) f(b.dataset.v); }; };
    const acabar = () => { S.listo = true; guardar(); limpiar(); Sonido.cerrarMicro(); C.hidden = true; C.className = ''; C.innerHTML = ''; $('#app').inert = false; App.volver(); };
    const P = [
      () => { cab(0, `<div class="medio">${pio('canta')}<h1>Soy Pío y te voy a enseñar a cantar</h1><p>Clases de pocos minutos. Yo canto, tú cantas y te digo qué corregir.</p></div>`); pie(['Empezar', () => { Sonido.piar('bien'); ir(1); }, 'oscuro']); },
      () => elige(cab(1, `<div class="medio">${pio('normal')}<h2>¿Para qué quieres cantar?</h2><div class="ops">${['Por gusto, en casa', 'Para no desafinar', 'Para cantar ante gente', 'Para cuidar mi voz'].map(x => `<button class="op" data-v="${x}">${x}</button>`).join('')}</div></div>`), v => { S.motivo = v; ir(2); }),
      () => elige(cab(2, `<div class="medio">${pio('normal')}<h2>¿Cuánto rato al día?</h2><div class="ops">${[[5, 'para coger el hábito'], [10, 'para notar cambios'], [15, 'en serio']].map(([m, t]) => `<button class="op" data-v="${m}">${m} minutos, ${t}</button>`).join('')}</div></div>`), v => { S.meta = +v; ir(3); }),
      voz,
    ];
    function voz(fallo) {
      const e = cab(3, `<div class="medio">${pio('canta')}<h2>¿Cómo es tu voz?</h2><p>${fallo ? 'No puedo usar el micrófono aquí. Elige tú y lo activamos luego.' : 'Léeme seis frases y te digo qué tipo de voz tienes. Es más o menos un minuto.'}</p><div class="ops">${fallo ? '' : `<button class="op" data-v="oir" style="display:flex;align-items:center;gap:10px;background:var(--sol)">${icono('micro')}Empezar la prueba</button>`}<button class="op" data-v="46">Grave</button><button class="op" data-v="52">Ni grave ni aguda</button><button class="op" data-v="57">Aguda</button></div></div>`);
      elige(e, async v => {
        if (v !== 'oir') { S.raiz = +v; return ir(4); }
        if (await Sonido.abrirMicro() !== 'ok') return voz(true);
        S.micro = true; guardar();
        pruebaVoz(cab(3, ''), () => ir(4), ['Elegir a mano', () => { limpiar(); Sonido.cerrarMicro(); voz(); }]);
      });
    }
    P[4] = () => { Sonido.cerrarMicro(); cab(4, `<div class="medio">${pio('fiesta')}<h2>Todo listo</h2><p>Tu nota de partida es ${L.nombreOctava(S.raiz)}. Si algo queda alto o bajo, se cambia en Progreso.</p><p>Canta una clase al día y tu racha irá creciendo.</p></div>`); pie(['Vamos', acabar, 'oscuro']); };
    ir(S.bienvenida || 0);
  }
  return { abrir, bienvenida };
})();
