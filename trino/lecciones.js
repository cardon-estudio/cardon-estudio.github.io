/* Trino · temario. Las notas van en semitonos sobre la nota cómoda de cada persona.
   Tipos de paso: idea, boca, respira, aire, nota, melodia, sirena, dinamica, oido, quiz, rango, voz, libre */
const idea = (titulo, texto, dibujo, puntos) => ({ t: 'idea', titulo, texto, dibujo, puntos });
const boca = (titulo, guia, poses, seg = 20, ritmo = 1, voz = false) => ({ t: 'boca', titulo, guia, poses, seg, ritmo, voz });
const mel = (titulo, guia, silabas, semis, x = {}) => ({ t: 'melodia', titulo, guia, bpm: 76, ...x,
  notas: semis.map((s, i) => { const [n, d = 1] = Array.isArray(s) ? s : [s]; return { s: n, d, l: Array.isArray(silabas) ? silabas[i] : silabas }; }) });
const quiz = (p, ops, porque) => ({ t: 'quiz', p, ops, porque }); // la primera opción es la correcta

const CANCIONES = {
  estrellita1: mel('Estrellita, primera parte', 'Seis notas por frase y una larga. Respira en cada pausa.',
    ['Es', 'tre', 'lli', 'ta', 'dón', 'dees', 'tás', 'me', 'pre', 'gun', 'to', 'qué', 'se', 'rás'],
    [0, 0, 7, 7, 9, 9, [7, 2], 5, 5, 4, 4, 2, 2, [0, 2]], { bpm: 84 }),
  estrellita2: mel('Estrellita, segunda parte', 'Ahora la melodía baja como una escalera.',
    ['En', 'el', 'cie', 'lo o', 'en', 'el', 'mar', 'un', 'dia', 'man', 'te', 'de', 'ver', 'dad'],
    [7, 7, 5, 5, 4, 4, [2, 2], 7, 7, 5, 5, 4, 4, [2, 2]], { bpm: 84 }),
  martinillo: mel('Martinillo', 'Cada frase se canta dos veces. La segunda, mejor que la primera.',
    ['Mar', 'ti', 'ni', 'llo', 'Mar', 'ti', 'ni', 'llo', 'duer', 'mes', 'tú', 'duer', 'mes', 'tú', 'sue', 'nan', 'las', 'cam', 'pa', 'nas', 'din', 'don', 'dan'],
    [0, 2, 4, 0, 0, 2, 4, 0, 4, 5, [7, 2], 4, 5, [7, 2], [7, .5], [9, .5], [7, .5], [5, .5], 4, 0, 0, -5, [0, 2]], { bpm: 88, sube: 3 }),
  alegria: mel('Himno de la alegría', 'Beethoven la escribió casi toda por pasos seguidos. Cántala con «la».', 'la',
    [4, 4, 5, 7, 7, 5, 4, 2, 0, 0, 2, 4, [4, 1.5], [2, .5], [2, 2], 4, 4, 5, 7, 7, 5, 4, 2, 0, 0, 2, 4, [2, 1.5], [0, .5], [0, 2]], { bpm: 96 }),
  cumple: mel('Cumpleaños feliz', 'El salto grande está en «de-se-a». Prepara el aire justo antes.',
    ['Cum', 'ple', 'a', 'ños', 'fe', 'liz', 'cum', 'ple', 'a', 'ños', 'fe', 'liz', 'te', 'de', 'se', 'a', 'mos', 'to', 'dos', 'cum', 'ple', 'a', 'ños', 'fe', 'liz'],
    [[-5, .75], [-5, .25], -3, -5, 0, [-1, 2], [-5, .75], [-5, .25], -3, -5, 2, [0, 2], [-5, .75], [-5, .25], 7, 4, 0, -1, [-3, 2], [5, .75], [5, .25], 4, 0, 2, [0, 2]], { bpm: 88, sube: 5 }),
  pollitos: mel('Los pollitos dicen', 'La favorita de Pío. Sube la escalera y baja con calma.',
    ['Los', 'po', 'lli', 'tos', 'di', 'cen', 'pí', 'o', 'pí', 'o', 'pí', 'o', 'cuan', 'do', 'tie', 'nen', 'ham', 'bre', 'cuan', 'do', 'tie', 'nen', 'frí', 'o'],
    [0, 2, 4, 5, [7, 2], [7, 2], 9, 9, 9, 9, [7, 2], [7, 2], 5, 5, 5, 5, [4, 2], [4, 2], 2, 2, 2, 2, [0, 2], [0, 2]], { bpm: 112 }),
  cucaracha: mel('La cucaracha', 'Rápida y con gracia. Las tres primeras notas son iguales.',
    ['La', 'cu', 'ca', 'ra', 'cha', 'la', 'cu', 'ca', 'ra', 'cha', 'ya', 'no', 'pue', 'de', 'ca', 'mi', 'nar', 'por', 'que', 'no', 'tie', 'ne', 'por', 'que', 'le', 'fal', 'ta', 'u', 'na', 'pa', 'ta', 'paʼ', 'an', 'dar'],
    [[-5, .5], [-5, .5], [-5, .5], [0, 1.5], 4, [-5, .5], [-5, .5], [-5, .5], [0, 1.5], 4, 0, [0, .5], [-1, .5], [-1, .5], [-3, .5], [-3, .5], [-5, 2],
      [-5, .5], [-5, .5], [-5, .5], [-1, 1.5], 2, [-5, .5], [-5, .5], [-5, .5], [-1, 1.5], 2, 7, [9, .5], [7, .5], [5, .5], [4, .5], [2, .5], [0, 2]], { bpm: 96, sube: 3 }),
  noche: mel('Noche de paz', 'Muy suave. La parte alta, con espacio y sin empujar.',
    ['No', 'che', 'de', 'paz', 'no', 'che', 'dea', 'mor', 'to', 'do', 'duer', 'meen', 'de', 'rre', 'dor'],
    [[7, 1.5], [9, .5], 7, [4, 3], [7, 1.5], [9, .5], 7, [4, 3], [14, 2], 14, [11, 2], 11, [12, 2], 12, [7, 3]], { bpm: 100, sube: -3 }),
  jingle: mel('Jingle Bells', 'El estribillo en inglés. Notas cortas y alegres.',
    ['Jin', 'gle', 'bells', 'jin', 'gle', 'bells', 'jin', 'gle', 'all', 'the', 'way', 'oh', 'what', 'fun', 'it', 'is', 'to', 'ride', 'in', 'a', 'one', 'horse', 'o', 'pen', 'sleigh', 'hey'],
    [4, 4, [4, 2], 4, 4, [4, 2], 4, 7, [0, 1.5], [2, .5], [4, 4], 5, 5, [5, 1.5], [5, .5], 5, 4, 4, [4, .5], [4, .5], 4, 2, 2, 4, [2, 2], [7, 2]], { bpm: 138 }),
  saints: mel('When the Saints', 'Un clásico de Nueva Orleans. Aguanta las notas largas.',
    ['Oh', 'when', 'the', 'saints', 'go', 'mar', 'ching', 'in', 'oh', 'when', 'the', 'saints', 'go', 'mar', 'ching', 'in'],
    [0, 4, 5, [7, 5], 0, 4, 5, [7, 5], 0, 4, 5, [7, 2], [4, 2], [0, 2], [4, 2], [2, 4]], { bpm: 144 }),
  gracia: mel('Amazing Grace', 'Lenta y ligada, como si no hubiera huecos entre las notas.',
    ['A', 'ma', 'zi', 'ng', 'grace', 'how', 'sweet', 'the', 'sound', 'that', 'saved', 'a', 'a', 'wretch', 'like', 'me'],
    [-5, [0, 2], [4, .5], [0, .5], [4, 2], 2, [0, 2], -3, [-5, 2], -5, [0, 2], [4, .5], [0, .5], [4, 2], 2, [7, 4]], { bpm: 92, sube: 3 }),
  bella: mel('Bella ciao', 'Tres «bella ciao» que caen y tres «ciao» arriba.',
    ['Es', 'ta', 'ma', 'ña', 'na', 'mehe', 'le', 'van', 'ta', 'do', 'o', 'be', 'lla', 'ciao', 'be', 'lla', 'ciao', 'be', 'lla', 'ciao', 'ciao', 'ciao'],
    [[-5, .5], [0, .5], [2, .5], [3, .5], [0, 2], [-5, .5], [0, .5], [2, .5], [3, .5], [0, 2], [-5, .5], [0, .5], [2, .5], 3, [2, .5], [0, .5], 3, [2, .5], [0, .5], 7, 7, [7, 2]], { bpm: 100, sube: 3 }),
  mangas: mel('Greensleeves', 'Melodía inglesa muy antigua. Cántala con «la», meciéndote.', 'la',
    [0, [3, 2], 5, [7, 1.5], [8, .5], 7, [5, 2], 2, [-2, 1.5], [0, .5], 2, [3, 2], 0, [0, 1.5], [-1, .5], 0, [2, 2], -1, [-5, 3]], { bpm: 126, sube: 3 }),
  adios: mel('Auld Lang Syne', 'La de Nochevieja en medio mundo.',
    ['Should', 'auld', 'ac', 'quain', 'tance', 'be', 'for', 'got', 'and', 'ne', 'ver', 'brought', 'to', 'mind'],
    [-5, [0, 1.5], [0, .5], 0, 4, [2, 1.5], [0, .5], 2, 4, [0, 1.5], [0, .5], 4, 7, [9, 3]], { bpm: 92, sube: 2 }),
};

// Prueba de voz: cada frase mide una cosa. No cambiar el orden: lo usa Logica.analizarVoz
const FRASES = [
  ['Hola, Pío. Hoy he venido a encontrar mi voz.', 'Con tu voz de siempre'],
  ['¿De verdad puedo aprender? ¡Pues claro que sí!', 'Pregúntalo y contéstalo con ganas'],
  ['Baja la voz, que el vecino está durmiendo.', 'Muy suave, pero sin susurrar'],
  ['¡Espérame, que ya voy para allá!', 'Fuerte, como a alguien al otro lado de la calle'],
  ['Uf, qué sueeeño tengooo.', 'Grave y con pereza, bajando la voz'],
  ['¡Yujuuu, lo conseguííí!', 'Aguda y contenta, sin apretar'],
];

const UNIDADES = [
  { nombre: 'Encuentra tu voz', lema: 'Lo primero, antes de cantar canciones', color: 'uva', lecciones: [
    { id: 'u0l1', nombre: 'Por dónde se empieza', icono: 'llama', pasos: [
      idea('Ya tienes voz de cantar', 'No es otra voz distinta. Es la tuya de hablar, con más aire y con las vocales más largas.', 'pio'),
      idea('El orden que funciona', 'Mucha gente empieza por una canción difícil y se frustra. Nosotros vamos así:', 'postura', ['Cuerpo suelto', 'Aire abajo, en la barriga', 'Tu nota cómoda', 'Alargar la voz sin apretar', 'Y entonces, canciones']),
      { t: 'respira', ciclo: [3, 1, 5], veces: 2 },
      quiz('¿Qué es lo primero para cantar bien?', ['Soltar el cuerpo y respirar', 'Cantar muy fuerte', 'Llegar a notas muy agudas'], 'La fuerza y los agudos llegan después. Sin aire y con tensión, no salen.') ] },
    { id: 'u0l2', nombre: '¿Qué voz tienes?', icono: 'micro', pasos: [
      { t: 'voz' },
      idea('Canta desde tu sitio', 'Una voz grave no es peor que una aguda. Cuando una canción no te va, lo normal es subirla o bajarla, y Trino ya lo hace por ti.', 'pio') ] },
    { id: 'u0l3', nombre: 'De hablar a cantar', icono: 'boca', pasos: [
      idea('Habla y no sueltes', 'Di «hola» y quédate en la «o»: hooola. Eso que ha sonado ya es una nota.', 'boca'),
      { t: 'nota', s: 0, seg: 3, l: 'o' },
      mel('Una frase en una nota', 'Dilo como un robot simpático. Todo a la misma altura.', ['Ho', 'la', 'Pí', 'o', 'soy', 'yo'], [0, 0, 0, 0, 0, [0, 2]], { bpm: 84 }),
      mel('La misma, con melodía', 'Igual que antes, pero la voz sube un poco y vuelve.', ['Ho', 'la', 'Pí', 'o', 'soy', 'yo'], [0, 2, 4, 2, 0, [0, 2]], { bpm: 84 }),
      quiz('Al cantar una palabra, ¿qué se alarga?', ['Las vocales', 'Las consonantes', 'Los silencios'], 'Prueba con «hola»: solo puedes quedarte en la «o» y en la «a».') ] },
    { id: 'u0l4', nombre: 'Tu zona cómoda', icono: 'cuerpo', pasos: [
      idea('Donde cantar no cuesta', 'Es la zona en la que podrías cantar un buen rato sin cansarte. Ahí vas a trabajar primero.', 'postura', ['El cuello está blando', 'La barbilla no se levanta', 'Podrías sonreír mientras cantas']),
      { t: 'sirena', meta: 5, como: 'Con una «uuu» suave, sube solo hasta donde siga siendo fácil y vuelve.' },
      { t: 'nota', s: 0, seg: 3, l: 'a' }, { t: 'nota', s: 4, seg: 3, l: 'a' },
      quiz('Una nota aguda te aprieta la garganta. ¿Qué haces?', ['Bajar y cantar más suave', 'Empujar más', 'Levantar la barbilla'], 'Si aprieta, todavía no toca. La zona crece sola con las semanas.') ] },
    { id: 'u0l5', nombre: 'Suena a ti', icono: 'cancion', pasos: [
      idea('No imites a nadie', 'Copiar a tu cantante favorito enseña cosas, pero tu color de voz es solo tuyo. Búscalo con sonidos cómodos.', 'pio'),
      boca('Busca tu zumbido', 'Mmm… hasta notar cosquillas en los labios y la nariz.', ['mm', 'mm2'], 15, 5, true),
      idea('Tu voz grabada te sonará rara', 'Le pasa a todo el mundo. Al hablar te oyes también por dentro, a través de los huesos, y la grabación solo recoge lo de fuera.', 'pio'),
      mel('Cántala y escúchate', 'Cuando acabes, toca «Escucharme» y busca una cosa que te guste.', ['Es', 'ta', 'es', 'mi', 'voz', 'y', 'sue', 'na', 'a', 'mí'], [0, 2, 4, 5, [7, 2], 5, 4, 2, 2, [0, 2]], { bpm: 88 }) ] },
  ] },
  { nombre: 'Despierta la voz', lema: 'Cuerpo, aire y tu primera nota', color: 'sol', lecciones: [
    { id: 'u1l1', nombre: 'La postura', icono: 'cuerpo', pasos: [
      idea('Tu cuerpo es el instrumento', 'Antes de cantar, colócalo. Ponte de pie, que vamos a hacerlo ahora.', 'postura', ['Pies separados como los hombros', 'Rodillas sueltas, sin bloquear', 'Hombros abajo y cuello largo', 'Mirada al frente, no al móvil']),
      boca('Suelta el cuello', 'Gira la cabeza despacio de lado a lado y deja caer la mandíbula.', ['reposo', 'suelta'], 20, .5),
      quiz('¿Cómo deben estar las rodillas al cantar?', ['Sueltas', 'Bien rectas y tensas', 'Muy dobladas'], 'Si las bloqueas, la tensión sube hasta el cuello y se oye en la voz.'),
      { t: 'aire', son: 's', meta: 6 } ] },
    { id: 'u1l2', nombre: 'Respirar abajo', icono: 'aire', pasos: [
      idea('El aire entra en la barriga', 'Pon una mano en el pecho y otra en la barriga. Al coger aire solo se mueve la de abajo.', 'diafragma'),
      { t: 'respira', ciclo: [4, 2, 6], veces: 3 },
      quiz('Al coger aire para cantar, ¿qué se mueve?', ['La barriga y las costillas', 'Los hombros', 'El pecho hacia arriba'], 'Si suben los hombros, el aire se queda arriba y se acaba antes.'),
      { t: 'aire', son: 's', meta: 9 } ] },
    { id: 'u1l3', nombre: 'Labios que vibran', icono: 'boca', pasos: [
      idea('Calentar sin forzar', 'Vibrar los labios calienta la voz con muy poco esfuerzo. Es lo primero que hacen muchos cantantes.', 'pio'),
      boca('Como un caballo', 'Labios juntos y sueltos. Suelta aire hasta que vibren: brrr.', ['trino', 'trino2'], 15, 9),
      boca('Ahora con voz', 'La misma vibración, pero con sonido. Si se para, sujeta las mejillas con dos dedos.', ['trino', 'trino2'], 15, 9, true),
      { t: 'sirena', meta: 5, como: 'Vibra los labios y sube y baja despacio, como una moto a lo lejos.' } ] },
    { id: 'u1l4', nombre: 'Tu primera nota', icono: 'nota', pasos: [
      idea('Escucha, piensa, canta', 'Yo hago una nota. Tú la escuchas, la cantas por dentro y luego la sueltas con «aaa».', 'pio'),
      { t: 'nota', s: 0, seg: 3, l: 'a' }, { t: 'nota', s: 2, seg: 3, l: 'a' },
      { t: 'nota', s: 4, seg: 4, l: 'o' },
      mel('Tres pasos', 'Las tres notas seguidas, sin prisa.', 'la', [0, 2, [4, 2]]) ] },
  ] },
  { nombre: 'La boca canta', lema: 'Vocales, mandíbula y lengua', color: 'coral', lecciones: [
    { id: 'u2l1', nombre: 'Las cinco vocales', icono: 'boca', pasos: [
      idea('Se canta en las vocales', 'Las consonantes empiezan la nota, pero la que se alarga es la vocal. Su forma decide cómo suenas.', 'boca'),
      boca('De la A a la U', 'Pasa de una a otra sin cortar el sonido. Exagera los gestos.', ['a', 'e', 'i', 'o', 'u'], 25, .7, true),
      mel('Cinco vocales, una nota', 'La nota no se mueve. Solo cambia la boca.', ['a', 'e', 'i', 'o', 'u'], [2, 2, 2, 2, [2, 2]]),
      quiz('En la palabra «sol», ¿qué letra alargas?', ['La o', 'La s', 'La l'], 'La vocal lleva la nota. La l se pone justo al final.') ] },
    { id: 'u2l2', nombre: 'Mandíbula suelta', icono: 'boca', pasos: [
      idea('Bostezar es técnica', 'Al empezar un bostezo se abre espacio por dentro. Ese hueco da una voz más redonda.', 'boca'),
      boca('El bostezo', 'Empieza un bostezo y quédate en el principio, con la boca cerrada casi hasta el final.', ['reposo', 'bostezo'], 18, .35),
      boca('Masticar aire', 'Mastica un chicle enorme con «ñam, ñam». Mandíbula grande y lenta.', ['cerrada', 'a'], 18, 1.1, true),
      mel('Ya, ya, ya', 'Deja caer la mandíbula en cada «ya».', 'ya', [4, 2, 0, 2, [4, 2]]) ] },
    { id: 'u2l3', nombre: 'Lengua despierta', icono: 'boca', pasos: [
      boca('Lengua fuera', 'Saca la lengua hacia la barbilla y vuelve. Sin prisa y sin dolor.', ['reposo', 'lengua'], 18, .6),
      boca('Erre larga', 'Haz «rrrr» con sonido, sin parar. Si no te sale, usa «la, la, la».', ['rr', 'rr2'], 15, 9, true),
      idea('Dónde descansa', 'Al cantar una vocal, la punta de la lengua descansa detrás de los dientes de abajo. Si se va hacia atrás, tapa el sonido.', 'boca'),
      mel('La, le, li', 'Solo se mueve la punta de la lengua.', ['la', 'le', 'li', 'lo', 'lu'], [0, 2, 4, 2, [0, 2]]) ] },
    { id: 'u2l4', nombre: 'Que se te entienda', icono: 'nota', pasos: [
      idea('Consonantes rápidas', 'Dilas cortas y claras para volver enseguida a la vocal. Así se entiende la letra y no se corta la melodía.', 'pio'),
      boca('Pa, ta, ca', 'Repite «pa-ta-ca» cada vez más rápido sin perder claridad.', ['cerrada', 'a', 'e'], 18, 3, true),
      mel('Ma, me, mi', 'Labios elásticos en cada eme.', ['ma', 'me', 'mi', 'mo', 'mu', 'mo', 'mi', 'me', 'ma'], [0, 2, 4, 5, 7, 5, 4, 2, [0, 2]], { bpm: 92 }),
      quiz('Si no se te entiende la letra, ¿qué haces?', ['Consonantes más claras y rápidas', 'Cantar más fuerte', 'Alargar las consonantes'], 'Más volumen no aclara nada. Lo que se entiende son las consonantes bien dichas.') ] },
  ] },
  { nombre: 'Afinar', lema: 'Del oído a la voz', color: 'cielo', lecciones: [
    { id: 'u3l1', nombre: 'Oído de canario', icono: 'oido', pasos: [
      idea('Afinar es escuchar', 'Casi todo el mundo puede aprender a afinar. Primero hay que notar si algo sube o baja.', 'pio'),
      { t: 'oido', n: 5, saltos: [7, 5, 4, 3] },
      { t: 'nota', s: 0, seg: 4, l: 'u' }, { t: 'nota', s: 5, seg: 4, l: 'u' } ] },
    { id: 'u3l2', nombre: 'Cinco notas', icono: 'nota', pasos: [
      mel('Subir la escalera', 'Cinco escalones. Cada uno en su sitio.', ['do', 're', 'mi', 'fa', 'sol'], [0, 2, 4, 5, [7, 2]]),
      mel('Bajar sin caerse', 'Al bajar es fácil quedarse corto. Piensa cada nota alta.', ['sol', 'fa', 'mi', 're', 'do'], [7, 5, 4, 2, [0, 2]]),
      quiz('¿Cuándo es más fácil desafinar hacia abajo?', ['Al bajar y al quedarte sin aire', 'Al sonreír', 'Al cantar de pie'], 'Sin aire la nota se cae. Mantén el mismo apoyo hasta el final.'),
      mel('Subir y bajar', 'De una sola vez, con un aire.', 'na', [0, 2, 4, 5, 7, 5, 4, 2, [0, 2]], { bpm: 96 }) ] },
    { id: 'u3l3', nombre: 'Saltos', icono: 'nota', pasos: [
      idea('Oye la nota antes de saltar', 'En un salto, imagina la nota de llegada antes de moverte. La voz va a donde ya está el oído.', 'pio'),
      { t: 'oido', n: 5, saltos: [4, 3, 2] },
      mel('El arpegio', 'Tres saltos y vuelta. La boca se abre un poco más arriba.', 'ma', [0, 4, 7, 4, [0, 2]]),
      mel('Salto y casa', 'Sales de casa, saltas y vuelves.', 'no', [0, 5, 0, 7, [0, 2]]) ] },
    { id: 'u3l4', nombre: 'Oído fino', icono: 'oido', pasos: [
      { t: 'oido', n: 6, saltos: [2, 1] },
      { t: 'nota', s: 3, seg: 5, l: 'i' },
      mel('Medios tonos', 'Pasos muy pequeños. Escucha mucho y mueve poco.', 'nu', [4, 3, 4, 5, [4, 2]], { bpm: 66 }),
      mel('La escala entera', 'Ocho notas. Si arriba molesta, canta más suave.', ['do', 're', 'mi', 'fa', 'sol', 'la', 'si', 'do'], [0, 2, 4, 5, 7, 9, 11, [12, 2]]) ] },
  ] },
  { nombre: 'Color y registros', lema: 'Pecho, cabeza y resonancia', color: 'uva', lecciones: [
    { id: 'u4l1', nombre: 'El zumbido', icono: 'boca', pasos: [
      idea('Nota la vibración', 'Canta con la boca cerrada, «mmm», y toca tu nariz. Si te cosquillea, el sonido está bien colocado.', 'pio'),
      boca('Mmm…', 'Labios juntos y dientes separados. Busca el cosquilleo en los labios.', ['mm', 'mm2'], 18, 5, true),
      { t: 'nota', s: 2, seg: 5, l: 'mmm' },
      mel('De la eme a la vocal', 'Abre la boca sin perder el cosquilleo.', ['mmm', 'mo', 'mmm', 'ma'], [[4, 2], [4, 2], [2, 2], [0, 2]], { bpm: 96 }) ] },
    { id: 'u4l2', nombre: 'Pecho y cabeza', icono: 'cuerpo', pasos: [
      idea('Dos maneras de vibrar', 'En las graves vibra el pecho, como al hablar. En las agudas la voz se vuelve ligera y parece subir a la cabeza.', 'postura', ['Pon la mano en el pecho y di «ooo» grave', 'Ahora imita a un búho, «uuu», agudo y suave', 'Fíjate en cómo cambia la vibración']),
      { t: 'nota', s: -2, seg: 4, l: 'o' },
      { t: 'nota', s: 12, seg: 3, l: 'u' },
      quiz('¿Cómo se llega mejor a una nota aguda?', ['Más ligero y con espacio', 'Empujando con la garganta', 'Subiendo la barbilla'], 'Empujar cierra la garganta. Con menos peso y más espacio, la nota sale.') ] },
    { id: 'u4l3', nombre: 'La sirena', icono: 'aire', pasos: [
      idea('Unir sin escalón', 'Entre pecho y cabeza hay un cambio. Las sirenas enseñan a la voz a cruzarlo sin romperse.', 'pio'),
      { t: 'sirena', meta: 8, como: 'Con una «uuu» suave, de lo grave a lo agudo y vuelta, sin saltos.' },
      { t: 'sirena', meta: 11, como: 'Otra vez, un poco más arriba. Si se rompe, no pasa nada: pasa más suave.' },
      mel('Octava ligera', 'Salta con «u» y deja que cambie sola.', 'u', [[0, 1], [12, 2], [0, 2]]) ] },
  ] },
  { nombre: 'Control', lema: 'Fuerza, agilidad y emoción', color: 'hoja', lecciones: [
    { id: 'u5l1', nombre: 'Suave y fuerte', icono: 'aire', pasos: [
      idea('El volumen sale del aire', 'Para cantar más fuerte usa más aire, no más garganta. Sigue la montaña con tu voz.', 'diafragma'),
      { t: 'dinamica', seg: 7 },
      { t: 'aire', son: 's', meta: 12 },
      { t: 'dinamica', seg: 9 } ] },
    { id: 'u5l2', nombre: 'Voz ágil', icono: 'nota', pasos: [
      idea('Pequeños saltitos', 'Di «ja, ja, ja» y nota cómo la barriga da un golpecito en cada una. Ese es el motor.', 'diafragma'),
      boca('Risa de Papá Noel', '«Jo, jo, jo» con la barriga. El cuello, quieto.', ['cerrada', 'o'], 15, 2.4, true),
      mel('Saltitos', 'Notas cortas y ligeras.', 'ja', [0, 2, 4, 2, 0, 4, 7, 4, [0, 2]], { bpm: 108 }),
      mel('Escala rápida', 'Sin apretar: la rapidez viene de soltar.', 'na', [0, 2, 4, 5, 7, 5, 4, 2, 0, 2, 4, 5, 7, 5, 4, 2, [0, 2]], { bpm: 138 }) ] },
    { id: 'u5l3', nombre: 'Frases largas', icono: 'aire', pasos: [
      { t: 'respira', ciclo: [3, 1, 9], veces: 3 },
      idea('Dónde respirar', 'Respira donde pondrías una coma. Nunca en mitad de una palabra. Decídelo antes de empezar.', 'pio'),
      mel('Todo en un aire', 'Notas largas unidas. Reparte el aire desde el principio.', 'a', [[0, 2], [2, 2], [4, 2], [2, 2], [0, 3]], { bpm: 92 }),
      { t: 'nota', s: 4, seg: 8, l: 'a' } ] },
  ] },
  { nombre: 'A cantar', lema: 'Canciones de verdad', color: 'sol', lecciones: [
    { id: 'u6l1', nombre: 'Estrellita', icono: 'cancion', pasos: [boca('Calienta', 'Vibra los labios con sonido.', ['trino', 'trino2'], 12, 9, true), CANCIONES.estrellita1, CANCIONES.estrellita2, { ...CANCIONES.estrellita1, titulo: 'Y el final' }] },
    { id: 'u6l2', nombre: 'Martinillo', icono: 'cancion', pasos: [
      { t: 'sirena', meta: 6, como: 'Calienta con una «uuu» suave, arriba y abajo.' },
      mel('El trozo rápido', 'Antes de la canción, lo difícil: «suenan las campanas».', ['sue', 'nan', 'las', 'cam', 'pa', 'nas'], [[7, .5], [9, .5], [7, .5], [5, .5], 4, [0, 2]], { bpm: 72 }), CANCIONES.martinillo] },
    { id: 'u6l3', nombre: 'Himno de la alegría', icono: 'cancion', pasos: [{ t: 'nota', s: 4, seg: 4, l: 'a' }, CANCIONES.alegria,
      idea('Cuéntalo, no solo lo cantes', 'Ya tienes las notas. Repítela pensando en algo bueno que te haya pasado: la voz lo nota.', 'pio'), CANCIONES.alegria] },
    { id: 'u6l4', nombre: 'Cumpleaños feliz', icono: 'cancion', pasos: [
      mel('El salto', 'La subida que casi todos fallan.', ['te', 'de', 'se', 'a', 'mos'], [[-5, 1], [-5, 1], [7, 2], 4, [0, 2]], { bpm: 76, sube: 5 }), CANCIONES.cumple,
      idea('Cuida tu voz siempre', 'Bebe agua, calienta y descansa. Cantar no debe doler.', 'pio', ['Si duele o rasca, para por hoy', 'Con ronquera, descansa la voz', 'Si la ronquera dura más de dos o tres semanas, ve al médico'])] },
  ] },
];

/* Práctica libre */
const PRACTICAS = [
  { id: 'p-calienta', nombre: 'Calentamiento', texto: 'Labios, zumbido y sirena', min: 3, icono: 'llama', pasos: () => [
    { t: 'respira', ciclo: [4, 1, 5], veces: 2 }, boca('Vibra los labios', 'Con sonido y sin apretar.', ['trino', 'trino2'], 20, 9, true),
    boca('Zumbido', 'Mmm… busca el cosquilleo.', ['mm', 'mm2'], 20, 5, true), { t: 'sirena', meta: 7, como: '«Uuu» suave de abajo arriba y vuelta.' }] },
  { id: 'p-voz', nombre: 'Mi tipo de voz', texto: 'Di seis frases y te escucho', min: 1, icono: 'oido', pasos: () => [{ t: 'voz' }] },
  { id: 'p-afinador', nombre: 'Afinador', texto: 'Canta libre y mira tu nota', icono: 'micro', pasos: () => [{ t: 'libre' }] },
  { id: 'p-boca', nombre: 'Gimnasia de boca', texto: 'Mandíbula, labios y lengua', min: 2, icono: 'boca', pasos: () => [
    boca('Beso y sonrisa', 'Labios hacia fuera y luego sonrisa enorme.', ['u', 'i'], 20, 1), boca('Lengua fuera', 'Hacia la barbilla y vuelta.', ['reposo', 'lengua'], 20, .6),
    boca('Mandíbula', 'Ábrela despacio y deja que cuelgue.', ['cerrada', 'bostezo'], 20, .5), boca('Vocales gigantes', 'Exagera cada gesto.', ['a', 'e', 'i', 'o', 'u'], 25, .8, true)] },
  { id: 'p-escalas', nombre: 'Escalas', texto: 'Cada vuelta, medio tono más', min: 3, icono: 'nota', pasos: () => [0, 1, 2, 3].map(k =>
    mel('Escala ' + (k + 1) + ' de 4', 'Cinco notas arriba y abajo.', 'na', [0, 2, 4, 5, 7, 5, 4, 2, [0, 2]], { bpm: 100, sube: k })) },
  { id: 'p-oido', nombre: 'Oído', texto: '¿Sube o baja?', min: 1, icono: 'oido', pasos: () => [{ t: 'oido', n: 8, saltos: [5, 3, 2, 2, 1] }] },
  { id: 'p-aire', nombre: 'Aire', texto: 'Respira y aguanta', min: 2, icono: 'aire', pasos: () => [{ t: 'respira', ciclo: [4, 4, 6], veces: 3 }, { t: 'aire', son: 's', meta: 15 }] },
  { id: 'p-rango', nombre: 'Mi rango', texto: 'Tu nota más grave y más aguda', min: 1, icono: 'cuerpo', pasos: () => [{ t: 'rango' }] },
  // Entrenamiento con ejercicios propios: no contiene la letra ni la melodía de la canción
  { id: 'p-sonrisa', nombre: 'Prepárate para «Die With A Smile»', texto: 'Balanceo, voz mixta y agudos sin gritar', min: 6, icono: 'cancion', pasos: () => {
    const vals = (t, g, l, n, a, x = {}) => mel(t, g, l, n, { bpm: 140, estilo: 'vals', acordes: Repertorio.acordes(a), ...x });
    return [
      idea('Qué te pide esta canción', 'Es una balada lenta que se mece de tres en tres. Empieza casi hablada y va creciendo hasta notas altas y largas.', 'pio', ['Mece el cuerpo: un, dos, tres', 'Empieza suave y guárdate fuerza', 'Arriba, más espacio y menos peso']),
      { t: 'respira', ciclo: [3, 1, 8], veces: 2 }, { t: 'sirena', meta: 9, como: 'Una «uuu» suave de lo grave a lo agudo y vuelta. Es tu puente entre pecho y cabeza.' },
      vals('El balanceo', 'Apóyate en el primer golpe de cada tres.', 'na', [[4, 2], 5, [7, 2], 5, [4, 2], 2, [0, 3]], '0M/6 5M/3 0M/3'),
      vals('Frase pegada', 'Casi como si hablaras, pero sin soltar la nota.', 'no', [4, 4, 5, 7, 5, 4, 2, 2, 4, [0, 3]], '0M/3 9m/3 7M/3 0M/3'),
      vals('Subir sin gritar', 'Con «gui», ligero. El sonido va hacia delante, no hacia arriba.', 'gui', [0, 4, 7, [12, 3], 12, 9, 7, [4, 3]], '0M/6 5M/3 0M/3'),
      vals('Nota alta que se queda', 'Aire repartido y mandíbula suelta hasta el final.', 'a', [7, 9, 11, [12, 6], [9, 3], [7, 3]], '7M/3 0M/6 5M/3 0M/3'),
      { t: 'dinamica', seg: 8 },
      idea('Ahora, la canción', 'Ve a Canciones y toca «Añadir canción». Sirve un karaoke en MIDI o tararearla mientras la escuchas con auriculares. Pío te la enseñará por partes.', 'pio')];
  } },
];
