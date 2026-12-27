/* Trino · repertorio: canciones originales de Trino y clásicos libres, con acompañamiento.
   Letra: sílaba/semitono/pulsos. «-» al final une con la sílaba siguiente; «~» junta dos palabras en una nota; «_/1» es silencio.
   Acordes: raíz y tipo (m menor, M mayor) / pulsos. Todo relativo a la tónica. */
const Repertorio = (() => {
  const notas = txt => { let t = 0; const r = []; for (const x of txt.trim().split(/\s+/)) { const [l, s, d] = x.split('/'); if (l === '_') { t += +s; continue; } r.push({ l: l.replace(/~/g, ' '), s: +s, d: +d, i: t }); t += +d; } return { r, t }; };
  const acordes = txt => txt.split(' ').map(x => { const [a, d] = x.split('/'); return { r: parseInt(a), menor: a.endsWith('m'), d: +d }; });
  const NEON = '0m/4 8M/4 3M/4 10M/4', MAREA = '0m/4 5m/4 10M/4 3M/4', RED = '0M/4 7M/4 9m/4 5M/4', RATO = '0M/4 9m/4 5M/4 7M/4';

  const LISTA = [
    { id: 'c-neon', nombre: 'Luces de neón', genero: 'Synth pop', nivel: 'Fácil', estilo: 'synth', bpm: 112, fondo: '#1B1D4D', acento: '#FF6FAE', original: true, partes: [
      ['Estrofa', NEON, 'Son/0/.5 las/0/.5 do-/3/1 ce~y/2/.5 la/0/.5 ciu-/0/.5 dad/0/1.5 _/3 no/3/.5 se/3/.5 quie-/7/1 re~ir/5/.5 a/3/.5 dor-/2/.5 mir/2/1.5 _/3'],
      ['Estrofa 2', NEON, 'Tú/0/.5 me/0/.5 mi-/3/1 ras/2/.5 al/0/.5 pa-/0/.5 sar/0/1.5 _/3 y/3/.5 yo/3/.5 no/7/1 me/5/.5 quie-/3/.5 ro/2/.5 ir/2/1.5 _/3'],
      ['Estribillo', NEON, 'Lu-/7/1.5 ces/7/.5 de/5/1 ne-/3/.5 ón/3/2.5 _/2 so-/7/.5 bre/7/.5 tu/7/1 piel/10/2 en-/5/.5 cién-/5/1 de-/3/.5 me/2/2'],
      ['Final', NEON, 'Lu-/7/1.5 ces/7/.5 de/5/1 ne-/3/.5 ón/3/2.5 _/2 bai-/7/.5 la~has-/7/.5 ta~el/7/.5 a-/5/.5 ma-/3/.5 ne-/5/.5 cer/3/1 o-/2/1 tra/2/1 vez/2/2'] ] },
    { id: 'c-marea', nombre: 'Marea alta', genero: 'Reggaetón', nivel: 'Media', estilo: 'dembow', bpm: 92, fondo: '#00555E', acento: '#FFB23E', original: true, partes: [
      ['Estrofa', MAREA, 'Ba-/7/.5 ja/7/.5 la/7/.5 per-/5/.5 sia-/3/1 na/3/1 sú-/5/.5 be-/5/.5 la/5/.5 can-/3/.5 ción/0/2 que~el/2/.5 ca-/2/.5 lor/5/1 de/5/.5 ju-/3/.5 lio/2/1 no/3/.5 pi-/3/.5 de/5/.5 per-/3/.5 dón/3/2'],
      ['Estribillo', MAREA, 'Su-/7/.5 be/7/.5 la/7/.5 ma-/10/.5 re-/7/1 a/3/1 sú-/8/.5 be-/8/.5 la/7/.5 más/5/2.5 que~es-/5/.5 ta/5/.5 no-/5/1 che/2/2 no~hay/3/1 fi-/5/1 nal/7/2'],
      ['Final', '0m/4 5m/4 10M/4 3M/2 0m/2', 'O-/7/.5 la/7/.5 que/7/.5 me/10/.5 lle-/7/1 va/3/1 llé-/8/.5 va-/8/.5 me~al/7/.5 mar/5/2.5 que/5/.5 con-/5/.5 ti-/5/1 go/2/2 sé/3/1 na-/2/1 dar/0/2'] ] },
    { id: 'c-red', nombre: 'Sin red', genero: 'Rock', nivel: 'Media', estilo: 'rock', bpm: 124, fondo: '#7A1420', acento: '#FFD23F', original: true, partes: [
      ['Estrofa', RED, 'Me/4/.5 di-/4/.5 je-/4/.5 ron/4/.5 que/2/.5 no/0/1.5 que~es-/2/.5 pe-/2/.5 ra-/2/.5 ra/2/.5 mi/4/.5 vez/2/1.5 y/0/.5 yo/0/.5 sal-/0/.5 té/4/.5 por-/4/.5 que/2/.5 sí/0/1 sin/0/.5 mi-/0/.5 rar/5/.5 a/4/.5 los/2/.5 pies/0/1.5'],
      ['Estribillo', RED, 'Voy/7/1 sin/7/1 red/4/2 y/2/.5 no/2/.5 me~im-/2/.5 por-/4/.5 ta/2/.5 caer/-1/1.5 si/0/.5 me/0/.5 le-/4/.5 van-/4/.5 to~o-/4/.5 tra/2/.5 vez/0/1 can-/5/.5 tan-/5/.5 do~a-/5/.5 pren-/4/.5 do~a/2/.5 vo-/4/.5 lar/0/1'],
      ['Final', '0M/4 7M/4 9m/4 5M/2 0M/2', 'Voy/7/1 sin/7/1 red/4/2 el/2/.5 mie-/2/.5 do/2/.5 se/4/.5 que-/2/.5 da~a-/2/.5 trás/-1/1 si/0/.5 gri-/4/.5 to/4/.5 más/7/.5 fuer-/4/.5 te~hoy/4/1.5 na-/5/.5 die/5/.5 me/4/.5 va~a/2/.5 pa-/2/.5 rar/0/1.5'] ] },
    { id: 'c-rato', nombre: 'Quédate un rato', genero: 'Balada', nivel: 'Difícil', estilo: 'balada', bpm: 74, fondo: '#5B3424', acento: '#FFC98A', original: true, partes: [
      ['Estrofa', RATO, 'Que-/4/.5 da/4/.5 ca-/4/.5 fé~en/5/.5 la/4/.5 me-/2/.5 sa/0/1 y/0/.5 llue-/0/.5 ve~en/0/.5 el/2/.5 co-/0/.5 ra-/-3/.5 zón/0/1 tu/5/.5 cha-/5/.5 que-/5/.5 ta~en/7/.5 la/5/.5 si-/4/.5 lla/0/1 y~es-/2/.5 ta/2/.5 can-/4/1 ción/2/2'],
      ['Estribillo', RATO, 'Qué-/7/1 da-/7/.5 te~un/5/.5 ra-/4/.5 to/2/.5 más/4/1 que~el/4/.5 mun-/4/.5 do/4/.5 pue-/5/.5 de~es-/4/.5 pe-/2/.5 rar/0/1 qué-/9/.5 da-/9/.5 te~y/9/.5 can-/7/.5 ta/5/.5 con-/5/.5 mi-/4/.5 go/0/.5 has-/2/.5 ta/2/.5 que/4/.5 sal-/5/.5 ga~el/4/.5 sol/2/1.5'],
      ['Final', '0M/4 9m/4 5M/2 7M/4 0M/2', 'Qué-/7/1 da-/7/.5 te~un/5/.5 ra-/4/.5 to/2/.5 más/4/1 _/4 que/5/.5 sin/5/.5 ti/9/1 no/7/.5 sue-/5/.5 na~i-/4/.5 gual/2/.5 la/2/1 can-/2/1 ción/0/2'] ] },
    { id: 'c-casa', nombre: 'House of the Rising Sun', genero: 'Folk, tradicional', nivel: 'Media', estilo: 'vals', bpm: 116, fondo: '#40210F', acento: '#FF8A3D', partes: [
      ['Primera frase', '0m/1 0m/3 3M/3 5M/3 8M/3 0m/3 3M/3 7M/3', 'There/0/1 is/0/1 a/2/1 house/3/1 in/7/1 New/5/2 Or-/0/1 leans/0/2 _/2 they/12/1 call/12/1 the/12/1 Ris-/10/1 ing/7/1 Sun/7/2 _/3'] ] },
    { id: 'c-feria', nombre: 'Scarborough Fair', genero: 'Folk, tradicional', nivel: 'Difícil', estilo: 'vals', bpm: 112, fondo: '#234A33', acento: '#F2B8C6', partes: [
      ['Estrofa', '0m/6 10M/3 0m/6 3M/3 0m/6', 'Are/0/2 you/0/1 go-/7/2 ing/7/1 to/2/1.5 Scar-/3/.5 brough/2/1 Fair/0/3 _/2 pars-/7/1 ley/10/1 sage/12/2 rose-/10/1 ma-/7/1 ry/9/1 and/5/1 thyme/7/2'],
      ['Final', '0m/4 3M/3 10M/6 0m/3 10M/6 0m/3', 'Re-/12/1 mem-/12/2 ber/12/1 me/10/1 to/7/1 one/7/1 who/5/1 li-/3/1 ves/2/1 there/-2/3 she/0/1 once/7/2 was/5/1 a/3/1 true/2/1 love/0/1 of/-2/2 mine/0/3'] ] },
  ];
  const DE = (id, clave, nombre, genero, nivel, fondo, acento) => ({ id, nombre, genero, nivel, fondo, acento, sueltas: clave });
  LISTA.push(
    DE('c-bella', ['bella'], 'Bella ciao', 'Popular italiana', 'Media', '#7D1F2B', '#FFD9A0'), DE('c-saints', ['saints'], 'When the Saints', 'Jazz de Nueva Orleans', 'Fácil', '#243B6B', '#FFCC1F'),
    DE('c-gracia', ['gracia'], 'Amazing Grace', 'Góspel', 'Media', '#2F4858', '#F6D8AE'), DE('c-jingle', ['jingle'], 'Jingle Bells', 'Navidad', 'Fácil', '#14532D', '#FF6B57'),
    DE('c-cucaracha', ['cucaracha'], 'La cucaracha', 'Popular mexicana', 'Media', '#8A3B12', '#8FE3C0'), DE('c-mangas', ['mangas'], 'Greensleeves', 'Balada antigua', 'Difícil', '#1F4D47', '#C7E59B'),
    DE('c-adios', ['adios'], 'Auld Lang Syne', 'Nochevieja', 'Media', '#2B2A55', '#FFE08A'), DE('c-noche', ['noche'], 'Noche de paz', 'Navidad', 'Difícil', '#1C3557', '#FFF1C2'),
    DE('c-alegria', ['alegria'], 'Himno de la alegría', 'Clásica', 'Fácil', '#69431A', '#FFDF7E'), DE('c-cumple', ['cumple'], 'Cumpleaños feliz', 'Para fiestas', 'Media', '#7A2450', '#FFC2D9'),
    DE('c-estrellita', ['estrellita1', 'estrellita2'], 'Estrellita', 'Infantil', 'Fácil', '#21406B', '#FFE27A'), DE('c-martinillo', ['martinillo'], 'Martinillo', 'Infantil', 'Media', '#5A3E1B', '#FFCE6B'),
    DE('c-pollitos', ['pollitos'], 'Los pollitos dicen', 'Infantil', 'Fácil', '#1E5A7A', '#FFCC1F'));

  function pasos(c, parte = -1, vel = 1) {
    const tema = { fondo: c.fondo, acento: c.acento };
    if (c.notas) { const p = Canciones.pasos(c, 0, vel).map(x => ({ ...x, tema })); return parte < 0 ? p : [p[parte]]; }
    if (c.sueltas) { const p = c.sueltas.map(k => ({ ...CANCIONES[k], bpm: CANCIONES[k].bpm * vel, tema })); return parte < 0 ? p : [p[parte]]; }
    const ps = parte < 0 ? c.partes : [c.partes[parte]], todas = [], ac = []; let t = 0;
    for (const [, a, l] of ps) { const { r } = notas(l), A = acordes(a); todas.push(...r.map(n => ({ ...n, i: n.i + t }))); ac.push(...A); t += A.reduce((s, x) => s + x.d, 0); }
    const orden = c.partes.flatMap(p => notas(p[2]).r.map(n => n.s)).sort((a, b) => a - b);
    return [{ t: 'melodia', titulo: parte < 0 ? c.nombre : `${c.nombre}: ${ps[0][0].toLowerCase()}`, guia: '', bpm: c.bpm * vel, sube: 5 - orden[orden.length >> 1], notas: todas, acordes: ac, estilo: c.estilo, tema }];
  }
  const partes = c => c.notas ? Canciones.partes(c.notas).map((_, i) => 'Parte ' + (i + 1)) : c.sueltas ? (c.sueltas.length > 1 ? c.sueltas.map((_, i) => 'Parte ' + (i + 1)) : []) : c.partes.length > 1 ? c.partes.map(p => p[0]) : [];
  const COL = [['#1D4E63', '#FFCC1F'], ['#6B2338', '#FFB59A'], ['#2A5136', '#F4E38C'], ['#3C3A6E', '#9AD8F5']];
  const mias = () => Canciones.todas().map((c, i) => ({ ...c, genero: 'Añadida por ti', nivel: '', mia: true, fondo: COL[i % 4][0], acento: COL[i % 4][1] }));
  const buscar = id => LISTA.find(c => c.id === id) || mias().find(c => c.id === id);
  return { LISTA, pasos, partes, mias, buscar, notas, acordes };
})();
