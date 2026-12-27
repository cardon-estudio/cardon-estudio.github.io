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
    { id: 'c-velvet', nombre: 'Velvet Shoes', genero: 'Funk', nivel: 'Difícil', reto: 'Ritmo a contratiempo y frases con chulería', estilo: 'funk', bpm: 106, fondo: '#5B0F2E', acento: '#FFC83D', ingles: true, funk: true, partes: [
      ['Verse', '0m/4 5M/4 0m/4 5M/4', 'Step/7/.5 in-/7/.5 side/10/1 _/.5 lights/7/.5 are/5/.5 low/3/.5 _/.5 shine/5/.5 from/5/.5 my/3/.5 head/5/.5 to/3/.5 toe/0/1 got/0/.5 the/0/.5 whole/3/.5 room/3/.5 turn-/7/.5 ing/5/.5 round/7/1 here/9/.5 comes/9/.5 the/7/.5 vel-/5/.5 vet/7/.5 sound/5/1.5'],
      ['Chorus', '0m/4 5M/4 0m/4 5M/4', 'Vel-/12/.5 vet/10/.5 shoes/12/1 _/.5 on/7/.5 the/10/.5 floor/7/.5 slide/9/.5 to/9/.5 the/7/.5 left/9/1 and/7/.5 back/5/1 vel-/12/.5 vet/10/.5 shoes/12/1 _/.5 want/7/.5 some/10/.5 more/7/.5 ev-/9/.5 ery-/9/.5 bo-/12/.5 dy/9/.5 clap/12/1 clap/12/1'],
      ['Final', '0m/4 5M/4 0m/4 5M/4 0m/4', 'Vel-/12/.5 vet/10/.5 shoes/12/1 _/.5 all/7/.5 night/10/.5 long/7/.5 sing/9/.5 it/9/.5 if/7/.5 you/9/.5 know/12/.5 this/9/.5 song/5/1 o-/12/.5 o-/15/.5 o-/12/.5 o-/10/.5 oh/7/2 one/9/.5 more/9/.5 time/12/2 _/1 go/12/4'] ] },
    { id: 'c-sunday', nombre: 'Sunday Suit', genero: 'Soul retro', nivel: 'Difícil', reto: 'Voz suave arriba, como en los años 50', estilo: 'vals', bpm: 138, fondo: '#1C4A73', acento: '#FFD3B0', ingles: true, funk: true, partes: [
      ['Verse', '0M/6 9m/6 5M/6 7M/6', 'I/4/1 pressed/4/1 my/4/1 best/7/2 blue/4/1 Sun-/0/1 day/2/1 suit/4/4 walked/5/1 ten/5/1 blocks/5/1 just/9/2 to/7/1 bring/7/1 you/5/1 fruit/2/3 _/1'],
      ['Chorus', '0M/6 9m/6 5M/6 7M/6', 'Dar-/7/1 ling/9/1 o-/12/3 pen/7/1 up/9/1 the/7/1 door/4/4 I/5/1 can/7/1 dance/9/3 you/12/1 right/11/1 cross/9/1 the/7/1 floor/2/3'],
      ['Final', '0M/6 9m/6 5M/6 7M/6 0M/6', 'Dar-/7/1 ling/9/1 sta-/12/2 a-/16/1 ay/12/1 till/9/1 the/7/1 end/4/4 Sun-/5/1 day/7/1 comes/9/3 a-/9/1 gai-/11/2 ai-/14/2 ain/11/2 oh/12/6'] ] },
    { id: 'c-slow', nombre: 'Last Slow Song', genero: 'Balada de piano', nivel: 'Difícil', reto: 'Mucho sentimiento y finales sostenidos', estilo: 'balada', bpm: 72, fondo: '#2A2450', acento: '#F2A7C0', ingles: true, funk: true, partes: [
      ['Verse', '5M/4 7M/4 4m/4 9m/4', 'They/0/.5 stacked/5/.5 the/5/.5 chairs/9/1 a-/7/.5 gainst/5/.5 the/4/.5 wall/2/2 _/2 one/4/.5 last/4/.5 re-/7/1 cord/4/.5 starts/7/1.5 to/4/.5 fa-/2/.5 a-/4/.5 all/0/2.5'],
      ['Chorus', '5M/4 7M/4 4m/4 9m/4', 'So/5/.5 give/9/.5 me/9/.5 the/7/.5 last/9/.5 slow/12/1.5 so-/11/1 o-/9/.5 ong/7/2.5 hold/7/.5 me/7/.5 like/4/.5 you/7/.5 ne-/11/1 ver/7/1 left/9/.5 my/7/.5 a-/9/.5 a-/7/.5 arms/4/2'],
      ['Final', '5M/4 7M/4 5M/2 7M/2 0M/4', 'So/5/.5 give/9/.5 me/9/.5 the/7/.5 last/9/.5 slow/12/1.5 so-/11/1 o-/9/.5 ong/7/2.5 turn/9/.5 the/9/.5 lights/12/1 down/11/1 stay/9/.5 here/7/.5 with/7/.5 me/12/3.5'] ] },
    { id: 'c-sugar', nombre: 'Sugar on the Radio', genero: 'Disco pop', nivel: 'Experto', reto: 'Energía sin gritar y final muy agudo', estilo: 'disco', bpm: 114, fondo: '#7A2A0E', acento: '#FFE07A', ingles: true, funk: true, partes: [
      ['Verse', '9m/4 5M/4 0M/4 7M/4', 'Win-/0/.5 dows/0/.5 down/4/.5 and/4/.5 the/2/.5 cit-/4/.5 y’s/2/.5 ours/0/.5 sun-/5/.5 set/5/.5 run-/5/.5 ning/4/.5 out/5/.5 of/4/.5 gold/0/1 your/0/.5 hand/4/.5 is/4/.5 tap-/7/.5 ping/7/.5 on/4/.5 the/2/.5 dash/4/.5 you/2/.5 nev-/7/.5 er/5/.5 do/7/.5 what/5/.5 you’re/2/.5 told/2/1'],
      ['Chorus', '9m/4 5M/4 0M/4 7M/4', 'Sug-/12/1 ar/9/.5 on/9/.5 the/7/.5 ra-/9/1 di-/7/.5 o/9/1.5 turn/9/.5 it/9/.5 up/12/1 now/9/.5 sug-/12/.5 ar/7/.5 don’t/7/.5 let/9/.5 it/7/.5 go-/12/1 o/7/.5 all/7/.5 ni-/11/.5 i-/14/.5 ight/11/1 ba-/9/.5 by/7/1'],
      ['Final', '9m/4 5M/4 0M/4 7M/4 0M/4', 'Sug-/12/1 ar/9/.5 on/9/.5 the/7/.5 ra-/9/1 di-/7/.5 o/9/1.5 turn/9/.5 it/9/.5 up/12/1 now/9/.5 sug-/12/.5 ar/7/.5 don’t/7/.5 let/9/.5 it/7/.5 go-/12/1 o/7/.5 all/7/.5 ni-/11/.5 i-/14/.5 ight/11/1 on/9/.5 the/7/1 ra-/12/.5 di-/14/.5 o/16/3'] ] },
    { id: 'c-glass', nombre: 'Glass Heart', genero: 'Power ballad', nivel: 'Difícil', reto: 'Salto de una octava y notas largas', estilo: 'balada', bpm: 70, fondo: '#3A2140', acento: '#FFB3C7', ingles: true, partes: [
      ['Verse', '0M/4 7M/4 9m/4 5M/4', 'You/-5/.5 left/0/.5 your/0/.5 coat/4/1 be-/2/.5 hind/0/1 the/-1/.5 door/2/2.5 _/1 and/0/.5 I/0/.5 still/4/.5 hear/4/.5 foot-/7/1 steps/4/1 on/5/.5 the/4/.5 floor/0/2 _/1'],
      ['Chorus', '0M/4 7M/4 9m/4 5M/4', 'Glass/0/1 heart/12/3 break-/11/.5 ing/11/.5 in/9/.5 the/7/.5 light/7/2 but/4/.5 I/7/.5 still/9/1 shi-/12/1 ine/9/1 all/9/.5 through/9/.5 the/7/.5 ni-/5/.5 i-/7/.5 ight/9/1.5'],
      ['Final', '0M/4 7M/4 9m/4 5M/2 7M/2 0M/4', 'Glass/0/1 heart/12/3 hold-/11/.5 ing/11/.5 on/9/.5 so/7/.5 tight/7/2 you/4/.5 can/7/.5 hear/9/1 it/7/.5 ring/12/1.5 one/9/1 more/9/1 ti-/11/1 i-/7/1 ime/12/4'] ] },
    { id: 'c-caller', nombre: 'Midnight Caller', genero: 'R&B', nivel: 'Experto', reto: 'Adornos: varias notas en una sílaba', estilo: 'soul', bpm: 80, fondo: '#142B4D', acento: '#F7C65B', ingles: true, partes: [
      ['Verse', '0m/4 5m/4 8M/4 7M/4', 'Ring-/0/.5 ing/3/.5 at/5/.5 my/7/.5 win-/10/.5 dow/7/.5 a-/5/.5 gain/7/.5 say-/8/.5 ing/8/.5 you/7/.5 for-/5/.5 got/3/.5 my/3/.5 name/0/1 but/0/.5 the/0/.5 way/3/.5 you/3/.5 smi-/8/.5 i-/7/.5 ile/3/1 gi-/2/.5 ives/5/.5 it/2/.5 a-/-1/.5 way/2/2'],
      ['Chorus', '0m/4 5m/4 8M/4 7M/4', 'Mid-/7/.5 night/12/1.5 call-/10/.5 er/7/1.5 don’t/8/.5 you/8/.5 ha-/12/.5 a-/10/.5 ang/8/.5 up/5/1.5 I’m/3/.5 al-/3/.5 read-/8/.5 y/7/.5 fall-/8/1 ing/3/1 o-/11/.5 o-/12/.5 o-/11/.5 ver/7/.5 you/7/2'],
      ['Final', '0m/4 5m/4 8M/2 7M/2 0m/4', 'Mid-/7/.5 night/12/1.5 call-/10/.5 er/7/1.5 stay/8/.5 on/8/.5 the/7/.5 li-/8/.5 i-/10/.5 ine/12/1.5 till/12/.5 the/10/.5 morn-/8/.5 ing/7/.5 comes/7/1 ba-/5/.5 by/2/.5 call/3/1 me/0/3'] ] },
    { id: 'c-skyline', nombre: 'Run the Skyline', genero: 'Dance pop', nivel: 'Experto', reto: 'Frases rápidas y un falsete arriba', estilo: 'disco', bpm: 116, fondo: '#5A1446', acento: '#6FE3D2', ingles: true, partes: [
      ['Verse', '0m/4 8M/4 3M/4 10M/4', 'Shoes/0/.5 in/0/.5 my/0/.5 hand/3/.5 and/3/.5 the/2/.5 street/0/.5 is/0/.5 ours/3/1 _/.5 got/0/.5 no/0/.5 map/3/.5 but/3/.5 the/2/.5 stars/3/1 tell/3/.5 me/5/.5 now/7/1 _/1 run/5/.5 run/5/.5 run/5/.5 run/2/.5 a-/3/.5 way/2/1.5'],
      ['Chorus', '0m/4 8M/4 3M/4 10M/4', 'Run/7/1 the/7/.5 sky-/12/1.5 line/7/1 till/8/.5 we/8/.5 touch/12/1 the/10/.5 blue/8/1.5 hi-/10/.5 igh/15/2 oh/14/.5 oh/10/1 no-/10/.5 thing/10/.5 left/10/.5 to/8/.5 lose/5/2'],
      ['Final', '0m/4 8M/4 3M/4 10M/4 0m/4', 'Run/7/1 the/7/.5 sky-/12/1.5 line/7/1 till/8/.5 we/8/.5 catch/12/1 the/10/.5 light/8/1.5 hi-/10/.5 igh/15/2 oh/14/.5 oh/10/1 you/10/.5 and/10/.5 me/10/.5 to-/8/.5 night/10/2 run/12/4'] ] },
    { id: 'c-smoke', nombre: 'Smoke and Rain', genero: 'Blues lento', nivel: 'Difícil', reto: 'Bajar por medios tonos sin desafinar', estilo: 'vals', bpm: 104, fondo: '#1E2F3A', acento: '#FFA45C', ingles: true, partes: [
      ['Verse', '0m/6 5m/6 8M/6 7M/6', 'Smoke/0/2 and/3/1 rain/7/3 on/8/1 the/7/1 old/6/1 back/5/1 road/0/2 ra-/3/1 di-/2/1 o/0/1 hum-/3/2 ming/0/1 soft/2/1 and/2/1 a-/-1/1 lone/2/3'],
      ['Chorus', '0m/6 5m/6 8M/6 7M/3 0m/3', 'Pour/12/2 down/10/1 on/7/1 me/7/2 wash/8/1 it/7/1 a-/6/1 way/5/3 all/3/1 that/3/1 I/8/1 car-/12/2 ry/8/1 goes/7/1 with/5/1 the/2/1 rain/0/3'] ] },
    { id: 'c-danny', nombre: 'Danny Boy', genero: 'Tradicional irlandesa', nivel: 'Experto', reto: 'Mucho rango y un agudo de los famosos', estilo: 'balada', bpm: 76, fondo: '#17513F', acento: '#FFD98A', ingles: true, partes: [
      ['But come ye back', '0M/3 0M/4 7M/2 5M/2 0M/4 7M/1', 'But/7/1 come/9/1 ye/11/1 back/12/3 when/11/1 sum-/11/1 mer’s/9/1 in/7/1 the/9/1 mea-/7/1 ea-/4/1 dow/0/2 _/1'],
      ['El agudo', '0M/3 0M/4 5M/4 0M/4 7M/1', '’Tis/7/1 I’ll/7/1 be/7/1 here/16/3 in/14/1 sun-/14/1 shine/12/1 or/9/1 in/12/1 sha-/7/1 a-/4/1 dow/0/2 _/1'],
      ['Final', '0M/3 0M/4 0M/2 7M/2 5M/2 7M/2 0M/4', 'Oh/-1/1 Dan-/0/1 ny/2/1 boy/4/3 oh/9/1 Dan-/7/1 ny/4/1 boy/2/2 I/0/1 love/-3/1 you/-1/2 so/0/4'] ] },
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
    return [{ t: 'melodia', titulo: parte < 0 ? c.nombre : `${c.nombre}: ${ps[0][0].toLowerCase()}`, guia: c.reto ? c.reto + '.' : '', bpm: c.bpm * vel, sube: 5 - orden[orden.length >> 1], notas: todas, acordes: ac, estilo: c.estilo, tema }];
  }
  const partes = c => c.notas ? Canciones.partes(c.notas).map((_, i) => 'Parte ' + (i + 1)) : c.sueltas ? (c.sueltas.length > 1 ? c.sueltas.map((_, i) => 'Parte ' + (i + 1)) : []) : c.partes.length > 1 ? c.partes.map(p => p[0]) : [];
  const COL = [['#1D4E63', '#FFCC1F'], ['#6B2338', '#FFB59A'], ['#2A5136', '#F4E38C'], ['#3C3A6E', '#9AD8F5']];
  const mias = () => Canciones.todas().map((c, i) => ({ ...c, genero: 'Añadida por ti', nivel: '', mia: true, fondo: COL[i % 4][0], acento: COL[i % 4][1] }));
  const buscar = id => LISTA.find(c => c.id === id) || mias().find(c => c.id === id);
  return { LISTA, pasos, partes, mias, buscar, notas, acordes };
})();
