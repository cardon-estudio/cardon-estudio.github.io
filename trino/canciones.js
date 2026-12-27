/* Trino · canciones propias: lee MIDI/karaoke, pasa voz a notas y reparte la letra. Todo queda en el navegador */
const Canciones = (() => {
  const CLAVE = 'trino.canciones', L = Logica;

  /* ---------- Letra en sílabas ---------- */
  const V = '[aeiouáéíóúü]', C = '[bcdfghjklmnñpqrstvwxyz]', ON = '(?:[bcfgpkdt]r|[bcfgpk]l|ch|ll|rr|qu(?=[eiéí])|gu(?=[eiéí])|' + C + ')';
  const NU = '(?:[iuü][aeoáéó][iuy](?!' + V + ')|[iuü][aeoáéó]|[aeoáéó][iuy](?!' + V + ')|iu|ui|uí|iú|' + V + ')';
  const SIL = new RegExp(`(?:${ON})*?${NU}(?:(?!${ON}${V})${C})*`, 'gi');
  function silabas(texto) {
    return texto.split(/\s+/).flatMap(p => { const w = p.replace(/[^\p{L}\p{N}'’]/gu, ''); if (!w) return []; const s = w.match(SIL); return s && s.join('') === w ? s : [w]; });
  }
  const unidas = t => t.split(/\s+/).flatMap(p => silabas(p).map((x, i, a) => i < a.length - 1 ? x + '-' : x));
  const ponerLetra = (notas, texto) => { const s = unidas(texto); return s.length ? notas.map((n, i) => ({ ...n, l: s[i] || '–' })) : notas; };

  /* ---------- MIDI y .kar ---------- */
  function leerMidi(datos) {
    const b = new Uint8Array(datos); let p = 0;
    const u = n => { let v = 0; while (n--) { if (p >= b.length) throw new Error('Archivo incompleto'); v = v * 256 + b[p++]; } return v; };
    const vlq = () => { let v = 0, x; do { x = u(1); v = v * 128 + (x & 127); } while (x & 128); return v; };
    const texto = x => { try { return new TextDecoder('utf-8', { fatal: true }).decode(x); } catch (e) { return new TextDecoder('windows-1252').decode(x); } };
    if (u(4) !== 0x4D546864) throw new Error('No es un archivo MIDI');
    const cab = u(4); u(2); const nt = u(2), div = u(2); p = 8 + cab;
    if (div & 0x8000) throw new Error('Este tipo de MIDI no se puede leer');
    const tempos = [[0, 5e5]], pistas = new Map(), letras = [], textos = [];
    for (let k = 0; k < nt && p + 8 <= b.length; k++) {
      const tipo = u(4), fin = Math.min(b.length, u(4) + p); if (tipo !== 0x4D54726B) { p = fin; k--; continue; }
      let t = 0, est = 0, nom = ''; const vivas = {};
      while (p < fin) {
        t += vlq(); let x = u(1);
        if (x === 0xFF) {
          const m = u(1), n = vlq(), d = b.subarray(p, p + n); p += n;
          if (m === 0x51) tempos.push([t, d[0] * 65536 + d[1] * 256 + d[2]]);
          else if (m === 3) nom = texto(d); else if (m === 5) letras.push([t, texto(d)]); else if (m === 1) textos.push([t, texto(d)]); else if (m === 0x2F) break;
        } else if (x === 0xF0 || x === 0xF7) { const n = vlq(); p += n; }
        else {
          let a; if (x & 128) { est = x; a = u(1); } else a = x;
          const q = est >> 4, c = est & 15, v = q === 12 || q === 13 ? 0 : u(1);
          if (q !== 9 && q !== 8 || c === 9) continue;
          const id = k + '-' + c, h = c + ':' + a;
          if (!pistas.has(id)) pistas.set(id, { id, nombre: '', notas: [] });
          const P = pistas.get(id); P.nombre = nom || P.nombre;
          if (vivas[h]) { vivas[h].f = t; delete vivas[h]; }
          if (q === 9 && v) P.notas.push(vivas[h] = { t, f: null, m: a });
        }
      }
      for (const n of Object.values(vivas)) n.f = t;
      p = fin;
    }
    tempos.sort((a, c) => a[0] - c[0]);
    const seg = t => { let s = 0; for (let i = 0; i < tempos.length && tempos[i][0] < t; i++) s += (Math.min(t, i + 1 < tempos.length ? tempos[i + 1][0] : t) - tempos[i][0]) * tempos[i][1] / div / 1e6; return s; };
    // Los .kar guardan la letra como texto; «/» y «\» marcan línea nueva y «@» datos
    const kar = (letras.length > 5 ? letras : textos.length > 15 ? textos : []).filter(x => !/^@/.test(x[1]) && x[1].trim()).map(([t, s]) => ({ i: seg(t), l: s.replace(/[\\/\r\n]/g, '').trim(), salto: /^[\\/\r\n]/.test(s), a: /^\s/.test(s), z: /\s$/.test(s) })).filter(x => x.l);
    if (kar.some(x => x.a || x.z)) kar.forEach((x, i) => { const y = kar[i + 1]; if (y && !x.z && !y.a && !y.salto && !/[.,;!?-]$/.test(x.l)) x.l += '-'; });
    const lista = [...pistas.values()].filter(x => x.notas.length > 4).map(P => {
      const notas = unaVoz(P.notas.map(n => ({ i: seg(n.t), f: seg(n.f), m: n.m })));
      const casan = kar.length ? kar.filter(k => notas.some(n => Math.abs(n.i - k.i) < .09)).length / kar.length - Math.max(0, notas.length / kar.length - 1.4) * .3 : 0;
      const acordes = 1 - notas.length / P.notas.length, me = L.media(notas.map(n => n.m));
      const punt = casan * 4 + (/vo[cz]|melod|lead|sing|cant/i.test(P.nombre) ? 2 : 0) - acordes * 2 - (me < 48 ? 1.5 : 0) + Math.min(1, notas.length / 150);
      return { nombre: P.nombre.trim() || 'Pista', notas, punt };
    }).filter(x => x.notas.length > 4).sort((a, c) => c.punt - a.punt);
    if (!lista.length) throw new Error('El archivo no tiene notas que cantar');
    if (kar.length) for (const P of lista) for (const n of P.notas) { let m = null; for (const k of kar) if (Math.abs(k.i - n.i) < .12 && (!m || Math.abs(k.i - n.i) < Math.abs(m.i - n.i))) m = k; n.l = m ? m.l : '–'; if (m && m.salto) n.salto = true; }
    return { pistas: lista, letra: kar.length > 5 };
  }
  // Se queda con la nota más aguda cuando suenan varias a la vez
  function unaVoz(ns) {
    const r = [];
    for (const n of ns.filter(n => n.f > n.i).sort((a, b) => a.i - b.i || b.m - a.m)) {
      const u = r[r.length - 1];
      if (u && n.i - u.i < .04) continue;
      if (u && u.f > n.i) { if (n.m < u.m - 4 && u.f - n.i > .2) continue; u.f = n.i; }
      r.push({ ...n });
    }
    return r.filter(n => n.f - n.i >= .06);
  }

  /* ---------- De voz a notas ---------- */
  function aNotas(muestras) {
    const r = []; let g = [];
    const cierra = f => { if (g.length > 2 && f - g[0].t >= .11) r.push({ i: g[0].t, f, m: Math.round(L.mediana(g.map(x => x.midi))) }); g = []; };
    let mudo = 0, raro = [];
    for (const m of muestras) {
      if (m.midi == null) { mudo = mudo || m.t; if (g.length && m.t - mudo > .09) { cierra(mudo); raro = []; } continue; }
      mudo = 0;
      if (g.length && Math.abs(m.midi - L.mediana(g.slice(-9).map(x => x.midi))) > .65) { raro.push(m); if (raro.length > 2 && m.t - raro[0].t > .07) { cierra(raro[0].t); g = raro; raro = []; } }
      else { raro = []; g.push(m); }
    }
    if (g.length) cierra(muestras[muestras.length - 1].t);
    return r;
  }
  async function deAudio(datos, avisa) {
    const a = await Sonido.listo().decodeAudioData(datos), x = a.getChannelData(0), sr = a.sampleRate, M = [], paso = Math.round(sr * .025);
    if (a.duration > 420) throw new Error('El audio dura más de siete minutos');
    for (let i = 0, k = 0; i + 2048 < x.length; i += paso, k++) {
      const v = x.subarray(i, i + 2048), hz = L.volumen(v) > .01 ? L.tono(v, sr) : null; M.push({ t: i / sr, midi: hz ? L.aMidi(hz) : null });
      if (k % 80 === 0) { avisa(i / x.length); await new Promise(r => setTimeout(r)); }
    }
    const n = aNotas(M), cubre = n.reduce((s, q) => s + q.f - q.i, 0) / a.duration;
    if (n.length < 5 || cubre < .2) throw new Error('No distingo la melodía. Tiene que ser una sola voz o un solo instrumento, sin acompañamiento');
    return n;
  }

  /* ---------- Convertir en ejercicios ---------- */
  function partes(notas) {
    const r = []; let g = [];
    for (const n of notas) {
      const u = g[g.length - 1], hueco = u ? n.i - u.f : 0, dura = u ? u.f - g[0].i : 0;
      if (u && (hueco > 1.5 || dura > 5 && (hueco > .35 || n.salto) || dura > 13 && hueco > .08 || dura > 18)) { r.push(g); g = []; }
      g.push(n);
    }
    if (g.length) { if (g.length < 4 && r.length && g[0].i - r[r.length - 1].at(-1).f < 1.5) r[r.length - 1].push(...g); else r.push(g); }
    return r;
  }
  // Toda la canción se traslada a la altura cómoda; a velocidad 1, un pulso = 0,6 s
  function pasos(c, desde = 0, vel = 1) {
    const centro = Math.round(L.mediana(c.notas.map(n => n.m))) - 5, P = partes(c.notas);
    return P.map((g, k) => ({ t: 'melodia', titulo: `Parte ${k + 1} de ${P.length}`, guia: 'Escucha la frase y cántala entera.', bpm: 100 * vel,
      notas: g.map(n => ({ s: n.m - centro, i: (n.i - g[0].i) / .6, d: Math.max(.12, n.f - n.i) / .6, l: n.l || 'la' })) })).slice(desde);
  }

  const todas = () => { try { return JSON.parse(localStorage.getItem(CLAVE)) || []; } catch (e) { return []; } };
  const escribir = l => { try { localStorage.setItem(CLAVE, JSON.stringify(l)); return true; } catch (e) { return false; } };
  const guardar = c => escribir([...todas().filter(x => x.id !== c.id), { ...c, notas: c.notas.map(n => ({ ...n, i: +n.i.toFixed(3), f: +n.f.toFixed(3) })) }]);
  const borrar = id => escribir(todas().filter(x => x.id !== id));
  return { silabas, ponerLetra, leerMidi, aNotas, deAudio, partes, pasos, todas, guardar, borrar };
})();
if (typeof module !== 'undefined') module.exports = Canciones;
