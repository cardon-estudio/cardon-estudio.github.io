/* Trino · dibujos en SVG: Pío, boca, cuerpo e iconos */
const Dibujos = (() => {
  const ROPA = {
    pajarita: { nombre: 'Pajarita', precio: 60, svg: '<g><path d="M100 152 76 140q-4 12 0 24zM100 152l24-12q4 12 0 24z" fill="#D9473B"/><path d="M76 140q-4 12 0 24l10-7v-11z" fill="#B53329"/><rect x="94" y="145" width="12" height="14" rx="4" fill="#B53329"/></g>' },
    gafas: { nombre: 'Gafas de sol', precio: 120, svg: '<g><path d="M52 80h96" stroke="#1C1C1E" stroke-width="5"/><path d="M54 78h40v12a19 17 0 0 1-38 0zM106 78h40l-2 12a19 17 0 0 1-38 0z" fill="#1C1C1E"/><path d="M62 83l12 0-9 14zM114 83l12 0-9 14z" fill="#fff" opacity=".28"/></g>' },
    cascos: { nombre: 'Auriculares', precio: 200, svg: '<g><path d="M40 92C36 22 164 22 160 92" fill="none" stroke="#3A3A44" stroke-width="9" stroke-linecap="round"/><rect x="28" y="78" width="22" height="38" rx="11" fill="#E8604C"/><rect x="150" y="78" width="22" height="38" rx="11" fill="#E8604C"/><rect x="42" y="82" width="9" height="30" rx="4" fill="#2A2A32"/><rect x="149" y="82" width="9" height="30" rx="4" fill="#2A2A32"/></g>' },
    chistera: { nombre: 'Chistera', precio: 300, svg: '<g transform="rotate(-7 100 40)"><path d="M72 40 68-4q32-10 64 0l-4 44z" fill="#26262C"/><path d="M71 30l1 12h56l1-12q-29 8-58 0z" fill="#D9473B"/><ellipse cx="100" cy="42" rx="48" ry="9" fill="#1C1C1E"/></g>' },
  };
  let n = 0;
  // animo: normal · canta · duerme · triste · fiesta
  function pio(animo = 'normal', puesta = App.estado.puesta) {
    const id = 'pi' + (++n), dorm = animo === 'duerme', triste = animo === 'triste', fiesta = animo === 'fiesta';
    const ojo = x => dorm ? `<path d="M${x - 10} 88q10 8 20 0" class="trazo"/>`
      : fiesta ? `<path d="M${x - 11} 92q11-16 22 0" class="trazo"/>`
      : `<g class="ojo" style="transform-origin:${x}px 88px"><ellipse cx="${x}" cy="88" rx="10.5" ry="12.5" fill="#1C1C1E"/><circle cx="${x + 3.5}" cy="83" r="4" fill="#fff"/><circle cx="${x - 3.5}" cy="93" r="2" fill="#fff" opacity=".7"/></g>`;
    return `<svg class="pio ${animo}" viewBox="0 -14 200 230" aria-hidden="true">
<defs><clipPath id="${id}"><path d="M100 30c44 0 73 40 73 88 0 44-29 70-73 70s-73-26-73-70c0-48 29-88 73-88z"/></clipPath></defs>
<ellipse cx="100" cy="208" rx="50" ry="5" fill="#000" opacity=".12"/>
<g class="cuerpo"><path d="M136 164q34 6 46 34-30 4-58-14z" fill="#D99A00"/>
<g stroke="#E27A1C" stroke-width="6" stroke-linecap="round" fill="none"><path d="M82 184v20m-11 3 11-5 11 5M118 184v20m-11 3 11-5 11 5"/></g>
<path d="M92 36q-16-20-6-30 4 12 14 20-4-20 8-28-2 16 4 28 8-10 18-8-12 8-14 20z" fill="#F2B100"/>
<g clip-path="url(#${id})"><path d="M20 20h160v180H20z" fill="#FFCF24"/><path d="M180 40c-6 90-50 130-130 146l20 20h120z" fill="#F2B100"/><ellipse cx="96" cy="150" rx="47" ry="40" fill="#FFE98F"/></g>
<g class="ala izq"><path d="M36 104q-28 22-20 56 24-2 38-26 4-20-18-30z" fill="#F2B100"/><path d="M22 154q14-4 24-20" stroke="#D99A00" stroke-width="3" fill="none" stroke-linecap="round"/></g>
<g class="ala der"><path d="M164 104q28 22 20 56-24-2-38-26-4-20 18-30z" fill="#E5A300"/><path d="M178 154q-14-4-24-20" stroke="#C98C00" stroke-width="3" fill="none" stroke-linecap="round"/></g>
<ellipse cx="52" cy="109" rx="11" ry="7" fill="#FF8A5C" opacity=".6"/><ellipse cx="148" cy="109" rx="11" ry="7" fill="#FF8A5C" opacity=".6"/>
${ojo(74)}${ojo(126)}
${triste ? '<path d="M60 70l20-6M140 70l-20-6" class="trazo" style="stroke-width:4"/>' : ''}
<g class="abajo"><path d="M84 107q16 24 32 0z" fill="#8C2F1B"/><path d="M92 113q8 9 16 0-8-4-16 0z" fill="#FF8A7A"/><path d="M85 109q15 24 30 0-2 19-15 19t-15-19z" fill="#E27A1C"/></g>
<path d="M81 107q19-24 38 0-19 9-38 0z" fill="#FF9A33"/><path d="M90 101q10-10 20 0" stroke="#FFC078" stroke-width="3" fill="none" stroke-linecap="round"/>
${puesta && ROPA[puesta] ? ROPA[puesta].svg : ''}</g>
${dorm ? '<g class="zeta" fill="currentColor" font-weight="700"><text x="156" y="46" font-size="24">z</text><text x="174" y="24" font-size="17">z</text></g>' : ''}
${fiesta ? '<g class="notas" fill="currentColor"><path d="M22 40v26a8 6 0 1 1-4-5V34l20-5v8zM176 30v24a8 6 0 1 1-4-5V26z"/></g>' : ''}</svg>`;
  }

  /* Boca: w ancho, h apertura, l lengua fuera, v vibra, d dientes */
  const POSES = {
    reposo: [62, 4, 0, 0], cerrada: [58, 2, 0, 0], suelta: [54, 34, 0, 0], a: [72, 62, 0, 0], e: [84, 36, 0, 0], i: [94, 18, 0, 0], o: [46, 50, 0, 0], u: [28, 22, 0, 0],
    trino: [56, 5, 0, 4], trino2: [60, 12, 0, -4], mm: [60, 2, 0, 1.5], mm2: [62, 2, 0, -1.5], bostezo: [56, 84, 0, 0], lengua: [66, 34, 46, 0], rr: [72, 30, 3, 2], rr2: [72, 32, 0, -2],
  };
  function boca(w, h, l, v) {
    const y = 92 + v * .5, a = y - h * .42, b = y + h * .58, x1 = 100 - w, x2 = 100 + w, g = 15;
    const forma = (dx, da, db) => `M${x1 - dx} ${y}C${100 - w * .5} ${a - da * 1.6} ${100 - w * .22} ${a - da * 1.5} 100 ${a - da}C${100 + w * .22} ${a - da * 1.5} ${100 + w * .5} ${a - da * 1.6} ${x2 + dx} ${y}C${100 + w * .6} ${b + db * 1.5} ${100 - w * .6} ${b + db * 1.5} ${x1 - dx} ${y}z`;
    const dien = Math.min(13, h * .28);
    return `<path d="${forma(9, g, g)}" fill="#E06A62"/><path d="${forma(9, g * .2, g)}" fill="#C94F4B" opacity=".55"/>
<clipPath id="cb"><path d="${forma(0, 0, 0)}"/></clipPath><path d="${forma(0, 0, 0)}" fill="#5A1720"/>
<g clip-path="url(#cb)"><rect x="${100 - w}" y="${a - 22}" width="${w * 2}" height="${22 + dien}" rx="6" fill="#fff"/><ellipse cx="100" cy="${b + 14}" rx="${w * .62}" ry="${Math.max(8, h * .42)}" fill="#F08C86"/></g>
${l > 4 ? `<path d="M${100 - 26} ${y + 6}h52v${l + h * .4}a26 24 0 0 1-52 0z" fill="#F08C86"/><path d="M100 ${y + 12}v${l + h * .3}" stroke="#D96C68" stroke-width="3" stroke-linecap="round"/>` : ''}`;
  }
  function animarBoca(svg, poses, ritmo) {
    const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let id, ini = performance.now();
    const pinta = t => {
      const k = quieto ? Math.floor((t - ini) / 2500) : (t - ini) / 1000 * ritmo, i = Math.floor(k) % poses.length;
      let f = quieto ? 0 : k % 1; if (ritmo < 4) f = Math.max(0, Math.min(1, (f - .35) / .65)); f = f * f * (3 - 2 * f);
      const A = POSES[poses[i]], B = POSES[poses[(i + 1) % poses.length]];
      svg.innerHTML = boca(...A.map((x, j) => x + (B[j] - x) * f));
      const act = f > .6 ? poses[(i + 1) % poses.length] : poses[i];
      if (svg.dataset.pose !== act) svg.dataset.pose = act;
      id = requestAnimationFrame(pinta);
    };
    id = requestAnimationFrame(pinta);
    return () => cancelAnimationFrame(id);
  }
  const bocaFija = p => `<svg class="dib" viewBox="0 20 200 150" aria-hidden="true">${boca(...POSES[p])}</svg>`;
  const vocales = () => `<div class="vocales" aria-hidden="true">${['a', 'e', 'i', 'o', 'u'].map(v => `<div><svg viewBox="0 20 200 150">${boca(...POSES[v]).replaceAll('cb', 'cb' + v)}</svg><b>${v.toUpperCase()}</b></div>`).join('')}</div>`;

  const persona = (extra, cls = '') => `<svg class="dib alto ${cls}" viewBox="0 0 200 230" aria-hidden="true">
<ellipse cx="100" cy="222" rx="54" ry="5" fill="#000" opacity=".1"/>
<path d="M84 140l-6 78h18l5-60 5 60h18l-8-78z" fill="#3B5C7E"/><path d="M106 158l5 60h13l-8-78h-14z" fill="#2F4A67"/>
<path d="M66 76q34-14 68 0l6 62q-3 7-10 5l-6-34v36H76v-36l-6 34q-7 2-10-5z" fill="#FFCF24"/><path d="M118 72q8 1 16 4l6 62q-3 7-10 5l-6-34v36h-12z" fill="#F2B100"/>
<rect x="91" y="54" width="18" height="22" rx="8" fill="#D99973"/><circle cx="100" cy="38" r="22" fill="#EBB48F"/><path d="M78 36q0-24 23-24t21 24q-10-12-24-12-12 0-20 12z" fill="#4A2E22"/>
<path d="M94 47q6 4 12 0" stroke="#4A2E22" stroke-width="2.5" fill="none" stroke-linecap="round"/><circle cx="92" cy="38" r="2" fill="#4A2E22"/><circle cx="108" cy="38" r="2" fill="#4A2E22"/>${extra}</svg>`;
  const postura = () => persona('<path d="M58 70v150M142 70v150" stroke="#E8604C" stroke-width="2.5" stroke-dasharray="3 7" stroke-linecap="round"/>');
  const diafragma = () => persona('<g class="barriga"><ellipse cx="100" cy="122" rx="20" ry="17" fill="#E8604C" opacity=".85"/></g><path class="flecha" d="M100 62v34m-8-8 8 8 8-8" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>');

  const I = {
    casa: '<path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>', onda: '<path d="M4 10v4M8 6v12M12 3v18M16 7v10M20 10v4"/>', grafica: '<path d="M5 20v-7M12 20V5M19 20v-11"/>',
    llama: '<path d="M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-2 1-4 2.500-5 .3 1.500 1 2.300 2 2.500C10 8.500 10.500 5.500 12 3z" fill="currentColor"/>',
    grano: '<path d="M12 3c5 4 6 8 6 11a6 6 0 0 1-12 0c0-3 1-7 6-11z" fill="currentColor"/>', escudo: '<path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z" fill="currentColor"/>',
    candado: '<rect x="6" y="11" width="12" height="9" rx="2" fill="currentColor"/><path d="M8.500 11V8a3.500 3.500 0 0 1 7 0v3"/>', ok: '<path d="M5 13l4.500 4.500L19 7"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>',
    estrella: '<path d="M12 3.500l2.600 5.400 5.900.8-4.300 4.100 1 5.900L12 16.900 6.800 19.700l1-5.900L3.500 9.700l5.900-.8z" fill="currentColor" stroke-linejoin="round"/>',
    micro: '<rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"/>', altavoz: '<path d="M4 10v4h3l5 4V6L7 10z" fill="currentColor"/><path d="M15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>',
    boca: '<path d="M3 12c3-4 6-5 9-3.500C15 7 18 8 21 12c-3 4.500-6 6-9 6s-6-1.500-9-6zM3 12c6 1.500 12 1.500 18 0"/>', aire: '<path d="M3 9h11a3 3 0 1 0-3-3M3 13h15a3 3 0 1 1-3 3M3 17h7"/>',
    nota: '<circle cx="8" cy="17.500" r="3" fill="currentColor"/><path d="M11 17.500V4l7 3"/>', cancion: '<circle cx="6.500" cy="18" r="2.500" fill="currentColor"/><circle cx="16.500" cy="16" r="2.500" fill="currentColor"/><path d="M9 18V6l10-2v12"/>',
    oido: '<path d="M7 10a5 5 0 1 1 10 0c0 4-4 4-4 7.500a3 3 0 0 1-5.500 1.500M10 10a2 2 0 1 1 4 0c0 1.500-2 2-2 3.500"/>', cuerpo: '<circle cx="12" cy="5.500" r="2.500" fill="currentColor"/><path d="M5 10h14M12 10v5m0 0-3 6m3-6 3 6"/>',
    sube: '<path d="M12 20V5m-6 6 6-6 6 6"/>', baja: '<path d="M12 4v15m-6-6 6 6 6-6"/>', mas: '<path d="M12 5v14M5 12h14"/>', flecha: '<path d="M9 5l7 7-7 7"/>',
  };
  const icono = (k, t = 24) => `<svg class="ic" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[k]}</svg>`;
  return { pio, animarBoca, bocaFija, vocales, postura, diafragma, icono, ROPA };
})();
