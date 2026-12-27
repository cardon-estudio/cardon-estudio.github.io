/* Trino · estado guardado y pantallas principales */
const App = (() => {
  const CLAVE = 'trino.v1', { icono, pio, ROPA } = Dibujos, L = Logica;
  const $ = (s, d = document) => d.querySelector(s);
  const base = () => ({ v: 1, listo: false, bienvenida: 0, motivo: '', meta: 5, raiz: 50, micro: false, hechas: {}, dias: {}, racha: 0, mejor: 0, ultimo: null,
    protectores: 1, protegidos: [], semillas: 0, ropa: [], puesta: null, rango: null, aire: 0, cascos: false, sonidos: true, habla: true, voz: null });
  let estado = base(), vista = 'aprender', aviso = null, mesVisto = 0;
  function cargar() {
    let s = null;
    try { s = JSON.parse(localStorage.getItem(CLAVE)); } catch (e) {}
    if (s && s.v === 1) Object.assign(estado, s);
  }
  function guardar() { try { localStorage.setItem(CLAVE, JSON.stringify(estado)); } catch (e) {} }

  const TODAS = UNIDADES.flatMap(u => u.lecciones.map(l => ({ ...l, unidad: u })));
  const abierta = i => i === 0 || !!estado.hechas[TODAS[i - 1].id] || !!estado.hechas[TODAS[i].id];
  const siguiente = () => TODAS.findIndex(l => !estado.hechas[l.id]);
  const dias = n => n + (n === 1 ? ' día' : ' días');
  const minHoy = () => estado.dias[L.dia()] || 0;
  const estrellitas = (n, t) => [1, 2, 3].map(i => `<span class="${i <= n ? 'si' : 'no'}">${icono('estrella', t)}</span>`).join('');

  /* ---------- Hoja inferior ---------- */
  function hoja(html, acciones = {}) {
    const d = $('#hoja'); d.innerHTML = html;
    d.onclick = e => {
      if (e.target === d) { d.close(); return; }
      const b = e.target.closest('[data-a]'); if (!b) return;
      d.close(); if (acciones[b.dataset.a]) acciones[b.dataset.a]();
    };
    if (!d.open) d.showModal();
  }

  /* ---------- Qué dice Pío ---------- */
  function saludo() {
    const h = new Date().getHours(), hoy = !!estado.dias[L.dia()];
    if (aviso === 'protegida') return ['normal', 'Ayer no viniste, pero un protector ha salvado tu racha.'];
    if (aviso === 'perdida') return ['triste', 'La racha volvió a cero. Lo que aprendiste sigue ahí: empezamos otra.'];
    if (h >= 23 || h < 6) return ['duerme', hoy ? 'Hoy ya has cumplido. A dormir, que la voz también descansa.' : 'Shhh… canta bajito, que es tarde.'];
    if (hoy) return ['fiesta', minHoy() >= estado.meta ? 'Meta de hoy cumplida. ¡Suenas mejor que ayer!' : 'Racha a salvo. ¿Otra cortita para llegar a tu meta?'];
    if (estado.racha && h >= 19) return ['triste', `Tu racha de ${dias(estado.racha)} acaba esta noche. Te basta con una clase.`];
    if (!Object.keys(estado.hechas).length) return ['canta', 'Hola, soy Pío. Ponte de pie, que empezamos.'];
    return ['canta', ['¿Calentamos? Tengo una clase lista para ti.', 'Bebe un poco de agua y a cantar.', 'Cinco minutos. Yo pongo la nota y tú la voz.'][new Date().getDate() % 3]];
  }

  /* ---------- Aprender ---------- */
  function aprender() {
    const [animo, dice] = saludo(), sig = siguiente(), prox = TODAS[sig < 0 ? TODAS.length - 1 : sig];
    const p = Math.min(1, minHoy() / estado.meta), c = 2 * Math.PI * 18;
    let i = 0;
    const X = [0, 46, 62, 34, -22, -58, -46];
    const unidades = UNIDADES.map(u => {
      const pts = [], filas = u.lecciones.map((l, k) => {
        const n = i++, x = X[k % 7], hecha = estado.hechas[l.id], ab = abierta(n); pts.push([100 + x * .72, 52 + k * 136]);
        return `<li><button class="nodo ${ab ? '' : 'cerrada'} ${n === sig ? 'actual' : ''}" style="--x:${x * .72}px" data-leccion="${n}">
          <span class="bola">${icono(ab ? l.icono : 'candado', 34)}</span>${hecha ? `<span class="mini">${estrellitas(hecha, 16)}</span>` : ''}
          <span>${l.nombre}<span class="oculto">${hecha ? `, ${hecha} de 3 estrellas` : ab ? '' : ', bloqueada'}</span></span></button></li>`;
      }).join('');
      const d = pts.map(([x, y], k) => k ? `C${pts[k - 1][0]} ${y - 68} ${x} ${y - 68} ${x} ${y}` : `M${x} ${y}`).join('');
      const alto = u.lecciones.length * 136;
      return `<section class="unidad ${u.color}"><div class="rotulo"><h2>${u.nombre}</h2><p>${u.lema}</p></div>
        <ol class="camino"><svg viewBox="0 0 200 ${alto}" height="${alto}" aria-hidden="true"><path d="${d}"/></svg>${filas}</ol></section>`;
    }).join('');
    return `<div class="aprende"><section class="portada"><div>
      <div class="cifras"><button class="cifra ${estado.dias[L.dia()] ? '' : 'apagada'}" data-ir="progreso" aria-label="Racha de ${dias(estado.racha)}">${icono('llama', 26)}${dias(estado.racha)}</button>
        <button class="cifra" data-ir="progreso" aria-label="${estado.semillas} semillas de alpiste">${icono('grano', 22)}${estado.semillas}</button>
        <button class="anillo" data-ir="progreso" aria-label="Hoy llevas ${Math.round(minHoy())} de ${estado.meta} minutos"><svg width="44" height="44" fill="none" stroke-width="5"><circle cx="22" cy="22" r="18" stroke="#5FA9D3"/><circle cx="22" cy="22" r="18" stroke="#1C1B19" stroke-linecap="round" stroke-dasharray="${p * c} ${c}" ${p ? '' : 'opacity="0"'}/></svg>${icono(p >= 1 ? 'ok' : 'nota', 20)}</button></div>
      <h1 class="oculto">Trino</h1>
      <div class="saludo">${pio(animo)}<p class="globo">${dice}</p></div>
      <button class="boton oscuro" data-empezar="${TODAS.indexOf(prox)}">${sig < 0 ? 'Repasar' : Object.keys(estado.hechas).length ? 'Continuar' : 'Empezar'}: ${prox.nombre}</button>
    </div></section><div class="ruta">${unidades}</div></div>`;
  }
  const minutos = l => Math.max(2, Math.round(l.pasos.reduce((s, p) => s + ({ idea: 15, boca: 25, respira: 40, quiz: 10, nota: 20, oido: 35 }[p.t] || 45), 0) / 60));
  function fichaLeccion(n) {
    const l = TODAS[n], ab = abierta(n), h = estado.hechas[l.id];
    if (!ab) return hoja(`${pio('normal')}<h2 id="hoja-t">Todavía no</h2><p>Termina antes «${TODAS[n - 1].nombre}». Cada clase prepara la voz para la siguiente.</p><button class="boton" data-a="x">Entendido</button>`);
    hoja(`<h2 id="hoja-t">${l.nombre}</h2><p>${l.unidad.nombre}. ${l.pasos.length} ejercicios, unos ${minutos(l)} minutos.${h ? ` Tienes ${h} de 3 estrellas.` : ''}</p>
      <button class="boton" data-a="ya">${h ? 'Repetir clase' : 'Empezar'}</button><button class="boton texto" data-a="x">Ahora no</button>`, { ya: () => empezar(n) });
  }
  const empezar = n => Clase.abrir({ id: TODAS[n].id, nombre: TODAS[n].nombre, pasos: TODAS[n].pasos, leccion: true });

  /* ---------- Práctica ---------- */
  function practicar() {
    const col = ['sol', 'uva', 'cielo', 'coral', 'hoja', 'uva', 'cielo', 'coral', 'sol'];
    return `<div class="pagina"><h1>Práctica</h1><p class="suave">Lo que te apetezca hoy. También cuenta para la racha.</p>
      <div class="fichas">${PRACTICAS.map((p, i) => `<button class="ficha ${col[i]}" data-practica="${p.id}">${icono(p.icono, 30)}<b>${p.nombre}</b><span>${p.texto}${p.min ? ` · ${p.min} min` : ''}</span></button>`).join('')}</div></div>`;
  }

  /* ---------- Canciones ---------- */
  const marca = c => estado.hechas[c.id] ? `<span class="marca" role="img" aria-label="${estado.hechas[c.id]} de 3 estrellas">${estrellitas(estado.hechas[c.id], 15)}</span>` : '';
  const tapa = c => `<button class="tapa" data-cancion="${c.id}"><span class="arte">${Portadas.ver(c)}${marca(c)}</span><b>${esc(c.nombre)}</b><small>${c.genero}</small></button>`;
  const cartel = L => `<div class="cartel">${L.map(c => `<button data-cancion="${c.id}" style="background:${c.fondo}"><span class="arte">${Portadas.ver(c)}${marca(c)}</span><span class="txt"><b>${c.nombre}</b><small>${c.genero} · ${c.nivel}</small>${c.reto ? `<small class="reto">${c.reto}</small>` : ''}</span></button>`).join('')}</div>`;
  function canciones() {
    const O = Repertorio.LISTA.filter(c => c.original), I = Repertorio.LISTA.filter(c => c.ingles), K = Repertorio.LISTA.filter(c => !c.original && !c.ingles), mias = Repertorio.mias();
    return `<div class="pagina disco"><h1>Canciones</h1>
      <h2 class="primero">Funk y soul en inglés</h2>${cartel(I.filter(c => c.funk))}
      <h2>Más en inglés, con nivel</h2>${cartel(I.filter(c => !c.funk))}
      <h2>En español</h2>${cartel(O)}
      <h2>Tus canciones</h2>${mias.length ? `<div class="rejilla" style="margin-bottom:18px">${mias.map(tapa).join('')}</div>` : ''}<button class="fila anadir" data-anadir><span class="redondo mas">${icono('mas')}</span><span><b>Añadir canción</b><small>Desde un karaoke, un audio o tu voz</small></span>${icono('flecha', 20)}</button>
      <h2>Clásicos</h2><div class="rejilla">${K.map(tapa).join('')}</div></div>`;
  }
  function fichaCancion(id) {
    const c = Repertorio.buscar(id); if (!c) return;
    const P = Repertorio.partes(c), sw = (i, t, s, v) => `<li class="ajuste"><label for="${i}">${t}<small>${s}</small></label><input class="inter" type="checkbox" role="switch" id="${i}" ${v ? 'checked' : ''}></li>`;
    let parte = -1, dejar = null, id2 = 0;
    hoja(`<div class="tema" style="--f:${c.fondo}"><div class="arte">${Portadas.ver(c)}</div><div><h2 id="hoja-t">${esc(c.nombre)}</h2><p>${c.genero}${c.nivel ? '. ' + c.nivel : ''}${c.reto ? '. ' + c.reto : ''}</p><button class="oir" id="k-oir">${icono('altavoz', 20)}<span>Escuchar</span></button></div></div>
      ${P.length ? `<div class="trozos" role="group" aria-label="Qué cantar">${['Entera', ...P].map((x, i) => `<button data-parte="${i - 1}" aria-pressed="${!i}">${x}</button>`).join('')}</div>` : ''}
      <ul class="lista">${sw('k-cascos', 'Llevo auriculares', 'Suena toda la banda mientras cantas', estado.cascos)}${sw('k-lento', 'Más despacio', 'Para aprenderla sin agobios', false)}</ul>
      <button class="boton" data-a="ya">${icono('micro')}Cantar</button>${c.mia ? '<button class="boton texto" data-a="fuera">Borrar canción</button>' : ''}`, {
      ya: () => Clase.abrir({ id: c.id, nombre: esc(c.nombre), pasos: Repertorio.pasos(c, parte, $('#k-lento').checked ? .72 : 1) }),
      fuera: () => hoja(`<h2 id="hoja-t">¿Borrar «${esc(c.nombre)}»?</h2><p>Tendrás que volver a añadirla si la quieres.</p><button class="boton peligro" data-a="si">Borrar</button><button class="boton" data-a="x">Cancelar</button>`, { si: () => { Canciones.borrar(id); delete estado.hechas[id]; guardar(); pintar(true); } }),
    });
    const d = $('#hoja'), bo = $('#k-oir');
    const calla = () => { clearTimeout(id2); if (dejar) { dejar(); dejar = null; Sonido.callar(); } if (bo.isConnected) bo.lastElementChild.textContent = 'Escuchar'; };
    d.querySelectorAll('[data-parte]').forEach(b => b.onclick = () => { parte = +b.dataset.parte; d.querySelectorAll('[data-parte]').forEach(x => x.setAttribute('aria-pressed', x === b)); calla(); });
    $('#k-cascos').onchange = e => { estado.cascos = e.target.checked; guardar(); };
    bo.onclick = () => {
      if (dejar) return calla();
      Sonido.listo(); const q = parte < 0 && c.partes && c.partes.length > 2 ? c.partes.findIndex(x => x[0] === 'Estribillo' || x[0] === 'Chorus' || x[0] === 'El agudo') : Math.max(0, parte), p = Repertorio.pasos(c, P.length ? q : -1, $('#k-lento').checked ? .72 : 1)[0], b = 60 / p.bpm; let t = 0;
      const E = p.notas.map(n => { const i = n.i != null ? n.i : t; t = i + n.d; return [i * b, w => Sonido.nota(estado.raiz + n.s + (p.sube || 0), w, n.d * b * .96, .26)]; });
      if (p.acordes) E.push(...Sonido.banda(p.acordes, p.estilo, estado.raiz + (p.sube || 0), b, true));
      dejar = Sonido.tocar(E, Sonido.ahora + .2); bo.lastElementChild.textContent = 'Parar'; id2 = setTimeout(calla, (t * b + 1) * 1000);
    };
    d.addEventListener('close', calla, { once: true });
  }

  /* ---------- Canciones propias ---------- */
  const esc = t => String(t).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const plural = (n, a) => `${n} ${a}${n === 1 ? '' : 's'}`;
  function anadir(fallo) {
    hoja(`<h2 id="hoja-t">Añadir canción</h2><p id="n-dice" role="status">${fallo ? esc(fallo) + '.' : 'Lo mejor es un archivo de karaoke o MIDI (.kar o .mid): trae las notas y a veces la letra. También vale un audio con una sola voz.'}</p>
      <input type="file" id="n-archivo" hidden><button class="boton" id="n-abrir">Elegir archivo</button><button class="boton gris" id="n-tararear">${icono('micro')}Tararearla</button><button class="boton texto" data-a="x">Cancelar</button>`);
    const d = $('#hoja'), vivo = $('#n-dice'), sigue = () => d.open && vivo.isConnected;
    $('#n-abrir').onclick = () => { Sonido.listo(); $('#n-archivo').click(); };
    $('#n-archivo').onchange = async e => {
      const f = e.target.files[0]; if (!f) return; const nombre = f.name.replace(/\.[^.]+$/, '').replace(/_/g, ' ');
      $('#n-abrir').disabled = $('#n-tararear').disabled = true;
      try {
        if (f.size > 60e6) throw new Error('El archivo pesa demasiado');
        const b = await f.arrayBuffer(), midi = new TextDecoder().decode(b.slice(0, 4)) === 'MThd'; let r;
        if (midi) r = Canciones.leerMidi(b);
        else { const n = await Canciones.deAudio(b, p => { if (sigue()) vivo.textContent = `Escuchando la melodía… ${Math.round(p * 100)} %`; }); r = { pistas: [{ nombre: 'Voz', notas: n }] }; }
        if (sigue()) repasar(nombre, r);
      } catch (x) { if (sigue()) anadir(x.name === 'EncodingError' ? 'No puedo abrir ese archivo. Prueba con .mid, .kar, .mp3 o .wav' : x.message); }
    };
    $('#n-tararear').onclick = async () => {
      if (await Sonido.abrirMicro() !== 'ok') { if (sigue()) vivo.textContent = 'No puedo usar el micrófono aquí. Elige un archivo o abre Trino en Safari o Chrome.'; return; }
      if (!sigue()) return Sonido.cerrarMicro();
      hoja(`<h2 id="hoja-t">Te escucho</h2><p>Canta o tararea la melodía con «ta, ta, ta». Una sola voz, sin música de fondo.</p><p class="grande" style="text-align:center" id="t-nota">–</p><button class="boton" id="t-fin">Ya está</button>`);
      const M = []; Sonido.escuchar(m => { M.push(m); if (m.midi != null) $('#t-nota').textContent = L.nombre(m.midi); });
      d.addEventListener('close', () => Sonido.cerrarMicro(), { once: true });
      $('#t-fin').onclick = () => { Sonido.cerrarMicro(); const n = Canciones.aNotas(M); n.length < 4 ? anadir('He oído muy pocas notas. Prueba más cerca del micro') : repasar('', { pistas: [{ nombre: 'Voz', notas: n }] }); };
    };
  }
  function repasar(nombre, r) {
    hoja(`<h2 id="hoja-t">Repásala</h2><p id="r-info"></p>
      <label class="campo-t">Nombre<input id="r-nombre" type="text" maxlength="60" autocomplete="off"></label>
      ${r.pistas.length > 1 ? '<label class="campo-t">Pista que se canta<select id="r-pista"></select></label>' : ''}
      <label class="campo-t">${r.letra ? 'Letra (ya viene en el archivo; escribe solo para cambiarla)' : 'Letra (si quieres, pégala aquí)'}<textarea id="r-letra" rows="4"></textarea></label>
      <button class="boton gris" id="r-oir">${icono('altavoz')}Escuchar el principio</button><button class="boton" id="r-guardar">Guardar canción</button><button class="boton texto" data-a="x">Cancelar</button>`);
    const d = $('#hoja'), P = $('#r-pista'), pista = () => r.pistas[P ? +P.value : 0]; $('#r-nombre').value = nombre;
    if (P) r.pistas.forEach((x, i) => P.append(new Option(`${i + 1}. ${x.nombre} (${x.notas.length} notas)`, i)));
    const info = () => { const n = pista().notas.length, s = Canciones.silabas($('#r-letra').value).length; $('#r-info').textContent = `${plural(n, 'nota')} en ${plural(Canciones.partes(pista().notas).length, 'parte')}.` + (s ? ` La letra tiene ${plural(s, 'sílaba')}: van una por nota.` : P ? ' Escúchala; si no es la melodía, cambia de pista.' : ''); };
    info(); $('#r-letra').oninput = info; if (P) P.onchange = () => { Sonido.callar(); info(); };
    $('#r-oir').onclick = () => { Sonido.callar(); const n = pista().notas; for (const x of n) if (x.i - n[0].i < 12) Sonido.nota(x.m, x.i - n[0].i, x.f - x.i); };
    d.addEventListener('close', () => Sonido.callar(), { once: true });
    $('#r-guardar').onclick = () => {
      const ok = Canciones.guardar({ id: 'c-mia-' + Date.now(), nombre: $('#r-nombre').value.trim() || 'Mi canción', notas: Canciones.ponerLetra(pista().notas, $('#r-letra').value) });
      if (!ok) { $('#r-info').textContent = 'Este navegador no me deja guardar. Comprueba que no estés en modo privado.'; return; }
      d.close(); pintar(true);
    };
  }

  /* ---------- Progreso ---------- */
  function calendario() {
    const h = new Date(), f = new Date(h.getFullYear(), h.getMonth() + mesVisto, 1), hoy = L.dia();
    const hueco = (f.getDay() + 6) % 7, total = new Date(f.getFullYear(), f.getMonth() + 1, 0).getDate();
    const nom = f.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' });
    let c = 'LMXJVSD'.split('').map(x => `<span class="suave" aria-hidden="true">${x}</span>`).join('') + '<span></span>'.repeat(hueco);
    for (let d = 1; d <= total; d++) {
      const k = L.dia(new Date(f.getFullYear(), f.getMonth(), d)), he = estado.dias[k], pr = estado.protegidos.includes(k);
      c += `<span class="${he ? 'hecho' : pr ? 'prot' : ''} ${k === hoy ? 'hoy' : ''}">${d}${he ? '<span class="oculto">practicado</span>' : pr ? '<span class="oculto">protegido</span>' : ''}</span>`;
    }
    return `<div class="mes"><header><button class="redondo" data-mes="-1" aria-label="Mes anterior">${icono('flecha', 20)}</button><h3>${nom[0].toUpperCase() + nom.slice(1)}</h3><button class="redondo" data-mes="1" aria-label="Mes siguiente" ${mesVisto >= 0 ? 'disabled style="opacity:.25"' : ''}>${icono('flecha', 20)}</button></header><div class="dias">${c}</div></div>`;
  }
  function teclado() {
    if (!estado.rango) return `<p class="suave">Aún no sabemos hasta dónde llega tu voz.</p><button class="boton gris" style="margin-top:12px" data-practica="p-rango">Medir mi rango</button>`;
    const [a, b] = estado.rango; let t = '';
    for (let m = 36; m <= 84; m++) t += `<i class="${[1, 3, 6, 8, 10].includes(m % 12) ? 'n' : ''} ${m >= Math.round(a) && m <= Math.round(b) ? 'si' : ''}"></i>`;
    return `<div class="teclas" aria-hidden="true">${t}</div><p>De <b>${L.nombreOctava(a)}</b> a <b>${L.nombreOctava(b)}</b>, ${Math.round(b - a)} semitonos.</p><button class="boton gris" style="margin-top:12px" data-practica="p-rango">Medir otra vez</button>`;
  }
  // Resumen de la prueba de voz, en Progreso y al terminarla
  function tuVoz(v) {
    const z = L.zona(v.habla), m = Math.max(3, Math.min(97, (v.habla - 40) / 21 * 100)), d = Math.round(v.hi - v.lo);
    const R = [['Al hablar', `Tu voz se mueve alrededor de ${L.nombreOctava(v.habla)}.`]];
    if (v.melodia != null) R.push(['Entonación', v.melodia < 4 ? 'Hablas bastante plano. Exagerar la melodía te ayudará a cantar.' : v.melodia < 9 ? 'Subes y bajas con naturalidad. Buena base para cantar.' : 'Muy expresiva: ya usas la voz como una melodía.']);
    if (v.contraste != null) R.push(['Suave y fuerte', v.contraste < 5 ? 'Casi no cambias de volumen. Lo entrenamos en «Control».' : v.contraste < 14 ? 'Controlas bien la diferencia entre suave y fuerte.' : 'Mucha diferencia entre suave y fuerte. Tienes potencia.']);
    if (d >= 5) R.push(['Recorrido', `De ${L.nombreOctava(v.lo)} a ${L.nombreOctava(v.hi)} hablando. Cantando suele ser más.`]);
    return `<div class="tuvoz"><h3>Voz ${L.ZONAS[z][1].toLowerCase()}</h3><p>Cerca de la zona de ${L.ZONAS[z][2]}</p>
      <div class="escala" aria-hidden="true"><i style="left:${m}%"></i></div><div class="extremos" aria-hidden="true"><span>Grave</span><span>Aguda</span></div>
      <dl>${R.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div>`;
  }
  const incrustada = (() => { try { return window.top !== window; } catch (e) { return true; } })();
  function progreso() {
    const total = Math.round(Object.values(estado.dias).reduce((a, b) => a + b, 0)), hechas = TODAS.filter(l => estado.hechas[l.id]).length;
    const sw = (id, t, s) => `<li class="ajuste"><label for="${id}">${t}<small>${s}</small></label><input class="inter" type="checkbox" role="switch" id="${id}" ${estado[id] ? 'checked' : ''}></li>`;
    return `<div class="pagina"><h1>Progreso</h1>
      <div class="racha">${pio(estado.racha ? 'canta' : 'normal')}<div><strong>${estado.racha}</strong>${estado.racha === 1 ? 'día seguido' : 'días seguidos'}</div></div>
      ${calendario()}
      <ul class="lista" style="margin-top:12px"><li class="fila"><span style="color:#3E8FBF;flex:none">${icono('escudo', 28)}</span><span><b>Protectores: ${estado.protectores} de ${L.MAX_PROT}</b><small>Salvan la racha si un día no puedes. Ganas uno cada 7 días.</small></span></li></ul>
      <dl class="datos"><div><dt>Mejor racha</dt><dd>${dias(estado.mejor)}</dd></div><div><dt>Tiempo cantado</dt><dd>${total} min</dd></div><div><dt>Clases</dt><dd>${hechas} de ${TODAS.length}</dd></div><div><dt>Aire en «sss»</dt><dd>${estado.aire ? estado.aire.toFixed(1).replace('.', ',') + ' s' : 'Sin medir'}</dd></div></dl>
      <h2>Tu voz</h2>${estado.voz ? tuVoz(estado.voz) : ''}<button class="boton ${estado.voz ? 'gris' : ''}" style="margin:12px 0 26px" data-practica="p-voz">${icono('micro')}${estado.voz ? 'Ver o repetir la prueba' : 'Descubrir mi tipo de voz'}</button>${teclado()}
      <h2>Vestuario de Pío</h2><p class="suave" style="margin-bottom:12px">Tienes ${estado.semillas} semillas. Las ganas en cada clase.</p>
      <div class="ropa">${Object.entries(ROPA).map(([k, r]) => { const mia = estado.ropa.includes(k); return `<button data-ropa="${k}" aria-pressed="${estado.puesta === k}">${pio('normal', k)}${r.nombre}<small>${mia ? (estado.puesta === k ? 'Puesto' : 'Ponérselo') : icono('grano', 16) + r.precio}</small></button>`; }).join('')}</div>
      <h2>Ajustes</h2><ul class="lista">
        <li class="ajuste"><label for="meta">Meta diaria</label><select id="meta">${[5, 10, 15, 20].map(m => `<option value="${m}" ${m === estado.meta ? 'selected' : ''}>${m} minutos</option>`).join('')}</select></li>
        <li class="ajuste"><label for="raiz">Tu nota cómoda<small>Todos los ejercicios parten de ella</small></label><select id="raiz">${Array.from({ length: 26 }, (_, i) => 40 + i).map(m => `<option value="${m}" ${m === estado.raiz ? 'selected' : ''}>${L.nombreOctava(m)}</option>`).join('')}</select></li>
        ${sw('cascos', 'Uso auriculares', 'La guía suena también mientras cantas')}${sw('sonidos', 'Sonidos de Pío', 'Pía cuando aciertas')}${sw('habla', 'Pío habla', 'Te guía en la prueba de voz y lee las explicaciones')}
        ${incrustada ? '' : `<li class="ajuste"><label for="hora">Recordatorio diario<small>Se añade a tu calendario</small></label><input type="time" id="hora" value="19:00"></li><li><button class="fila" data-recordar><span><b>Añadir al calendario</b></span>${icono('flecha', 20)}</button></li>`}
        <li><button class="fila" data-borrar style="color:var(--mal)"><span><b>Empezar de cero</b></span></button></li></ul>
      <p class="suave" style="margin-top:16px;font-size:15px">Tu voz se analiza en este dispositivo y no se envía a ningún sitio. El progreso se guarda en este navegador.</p></div>`;
  }
  function recordar() {
    const [h, m] = $('#hora').value.split(':'), f = L.dia().replaceAll('-', '');
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Trino//ES', 'BEGIN:VEVENT', 'UID:trino-diario', `DTSTAMP:${f}T000000Z`, `DTSTART:${f}T${h}${m}00`, 'DURATION:PT10M', 'RRULE:FREQ=DAILY', 'SUMMARY:Cantar con Pío', 'BEGIN:VALARM', 'TRIGGER:PT0M', 'ACTION:DISPLAY', 'DESCRIPTION:Cinco minutos y la racha sigue', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); a.download = 'trino.ics'; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  }
  function vestir(k) {
    const r = ROPA[k];
    if (estado.ropa.includes(k)) { estado.puesta = estado.puesta === k ? null : k; guardar(); return pintar(true); }
    if (estado.semillas < r.precio) return hoja(`${pio('normal', k)}<h2 id="hoja-t">Te faltan ${r.precio - estado.semillas} semillas</h2><p>Cada clase da entre 15 y 25.</p><button class="boton" data-a="x">Vale</button>`);
    hoja(`${pio('fiesta', k)}<h2 id="hoja-t">${r.nombre}</h2><p>Cuesta ${r.precio} semillas y tienes ${estado.semillas}.</p><button class="boton" data-a="si">Comprar</button><button class="boton texto" data-a="x">Ahora no</button>`,
      { si: () => { estado.semillas -= r.precio; estado.ropa.push(k); estado.puesta = k; guardar(); Sonido.piar('bien'); pintar(true); } });
  }

  /* ---------- Pintar y tocar ---------- */
  function pintar(quieto) {
    const y = scrollY;
    $('#vista').innerHTML = { aprender, canciones, practicar, progreso }[vista]();
    $('#barra').innerHTML = [['aprender', 'casa', 'Aprender'], ['canciones', 'cancion', 'Canciones'], ['practicar', 'onda', 'Práctica'], ['progreso', 'grafica', 'Progreso']]
      .map(([k, i, t]) => `<button data-ir="${k}" ${k === vista ? 'aria-current="page"' : ''}>${icono(i, 26)}${t}</button>`).join('');
    scrollTo(0, quieto ? y : 0);
  }
  function revisar() {
    const r = L.revisarRacha(estado);
    if (r) { aviso = r; guardar(); } else if (estado.dias[L.dia()]) aviso = null;
  }
  function volver() { revisar(); pintar(true); $('#vista').focus({ preventScroll: true }); }

  function arrancar() {
    cargar(); revisar();
    document.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b || b.closest('#clase,#hoja')) return;
      const d = b.dataset;
      if (d.ir) { vista = d.ir; mesVisto = 0; pintar(); }
      else if (d.empezar) empezar(+d.empezar);
      else if (d.leccion) fichaLeccion(+d.leccion);
      else if (d.practica) { const p = PRACTICAS.find(x => x.id === d.practica); Clase.abrir({ id: p.id, nombre: p.nombre, pasos: p.pasos() }); }
      else if (d.cancion) fichaCancion(d.cancion);
      else if ('anadir' in d) anadir();
      else if (d.mes) { mesVisto = Math.min(0, mesVisto + +d.mes); pintar(true); }
      else if (d.ropa) vestir(d.ropa);
      else if ('recordar' in d) recordar();
      else if ('borrar' in d) hoja(`${pio('triste')}<h2 id="hoja-t">¿Empezar de cero?</h2><p>Se borran la racha, las clases y las semillas de este navegador. Tus canciones se quedan. No se puede deshacer.</p><button class="boton peligro" data-a="si">Borrar todo</button><button class="boton" data-a="x">Cancelar</button>`,
        { si: () => { for (const k in estado) delete estado[k]; Object.assign(estado, base()); guardar(); vista = 'aprender'; pintar(); Clase.bienvenida(); } });
    });
    document.addEventListener('change', e => {
      const { id, value, checked } = e.target;
      if (id === 'meta' || id === 'raiz') estado[id] = +value; else if (id === 'cascos' || id === 'sonidos' || id === 'habla') estado[id] = checked; else return;
      guardar();
    });
    document.addEventListener('visibilitychange', () => { if (!document.hidden && $('#clase').hidden && !$('#hoja').open) { revisar(); pintar(true); } });
    pintar();
    if (!estado.listo) Clase.bienvenida();
    if (!incrustada && 'serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
  }
  return { get estado() { return estado; }, $, guardar, hoja, tuVoz, volver, arrancar, dias, estrellitas, minHoy };
})();
