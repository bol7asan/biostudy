'use strict';
/* =========================================================
   Generated SVG diagrams. Use in topic content with:
   <figure class="diagram" data-diagram="name"><figcaption>…</figcaption></figure>
   ========================================================= */
const DIAGRAMS = (() => {
  const GRAY = '#7c8799';
  const DARK = '#1d2330';
  const DEFS = `<defs><marker id="dg-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${GRAY}"/></marker>
    <marker id="dg-arrow-red" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#d64545"/></marker></defs>`;
  const svg = (w, h, label, inner) =>
    `<svg class="dg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" font-family="Inter, -apple-system, Segoe UI, Roboto, sans-serif">${DEFS}${inner}</svg>`;
  const f = n => (+n).toFixed(1);

  function text(x, y, s, o = {}) {
    const lines = Array.isArray(s) ? s : [s];
    const size = o.size || 13, lh = o.lh || size * 1.3;
    const cls = o.dark ? '' : ` class="${o.cls || 'dg-text'}"`;
    const fill = o.fill ? ` fill="${o.fill}"` : (o.dark ? ` fill="${DARK}"` : '');
    return `<text x="${x}" y="${y}" font-size="${size}" text-anchor="${o.anchor || 'start'}" font-weight="${o.weight || 400}"${cls}${fill}${o.italic ? ' font-style="italic"' : ''}>${lines.map((l, i) => `<tspan x="${x}" dy="${i ? lh : 0}">${l}</tspan>`).join('')}</text>`;
  }
  const line = (x1, y1, x2, y2, o = {}) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.color || GRAY}" stroke-width="${o.w || 1.6}"${o.arrow ? ` marker-end="url(#${o.red ? 'dg-arrow-red' : 'dg-arrow'})"` : ''}${o.dash ? ' stroke-dasharray="5 4"' : ''}/>`;
  const box = (x, y, w, h, fill, o = {}) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r === undefined ? 10 : o.r}" fill="${fill}" stroke="${o.stroke || 'none'}" stroke-width="${o.sw || 1.5}"${o.dash ? ' stroke-dasharray="5 4"' : ''}/>`;
  const pill = (x, y, w, label) =>
    box(x, y, w, 24, '#ffe3e3', { r: 12, stroke: '#e05252' }) + text(x + w / 2, y + 16, label, { anchor: 'middle', size: 11.5, weight: 700, fill: '#b42318', cls: 'x' });
  const rng = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  /* ---------- Prostate zones ---------- */
  function zones() {
    const L = (px, py, tx, ty, title, sub) =>
      line(px, py, tx - 8, ty - 4) + `<circle cx="${px}" cy="${py}" r="3.5" fill="${GRAY}"/>` +
      text(tx, ty, title, { weight: 700, size: 14 }) + text(tx, ty + 17, sub, { size: 12, cls: 'dg-muted' });
    return svg(860, 350, 'Schematic of prostate zones', `
      <ellipse cx="260" cy="175" rx="200" ry="140" fill="#f6b3b3" stroke="#c0505f" stroke-width="2"/>
      <path d="M75,122 A200,140 0 0 1 445,122 Q260,80 75,122 Z" fill="#cfd5de" stroke="#8a93a3" stroke-width="1.5"/>
      <ellipse cx="260" cy="238" rx="85" ry="34" fill="#a9cdf2" stroke="#4a7fb5" stroke-width="1.5"/>
      <ellipse cx="210" cy="150" rx="58" ry="46" fill="#ffe08a" stroke="#c9a227" stroke-width="1.5"/>
      <ellipse cx="310" cy="150" rx="58" ry="46" fill="#ffe08a" stroke="#c9a227" stroke-width="1.5"/>
      <circle cx="260" cy="145" r="13" fill="#fff" stroke="#555" stroke-width="1.5"/>
      <circle cx="242" cy="238" r="5" fill="#fff" stroke="#4a7fb5"/><circle cx="278" cy="238" r="5" fill="#fff" stroke="#4a7fb5"/>
      ${text(260, 22, 'ANTERIOR', { anchor: 'middle', size: 12, weight: 700, cls: 'dg-muted' })}
      ${text(260, 340, 'POSTERIOR (rectum side, palpable on DRE)', { anchor: 'middle', size: 12, weight: 700, cls: 'dg-muted' })}
      ${text(210, 154, 'TZ', { anchor: 'middle', size: 13, weight: 700, dark: true })}
      ${text(310, 154, 'TZ', { anchor: 'middle', size: 13, weight: 700, dark: true })}
      ${text(260, 266, 'CZ', { anchor: 'middle', size: 12, weight: 700, dark: true })}
      ${text(130, 245, 'PZ', { anchor: 'middle', size: 15, weight: 700, dark: true })}
      ${L(380, 90, 500, 50, 'Anterior fibromuscular stroma', 'Non-glandular; cancers are rare here')}
      ${L(272, 140, 500, 104, 'Urethra', 'Runs through the gland; the TZ surrounds it')}
      ${L(342, 165, 500, 158, 'Transition zone (TZ)', '~5% of gland · origin of BPH · ~20–25% of cancers')}
      ${L(330, 246, 500, 212, 'Central zone (CZ)', '~25% of gland · around ejaculatory ducts · ~5–10% of cancers')}
      ${L(400, 262, 500, 266, 'Peripheral zone (PZ)', '~70% of gland · ~70% of cancers')}
    `);
  }

  /* ---------- Benign gland vs adenocarcinoma ---------- */
  function gland() {
    let s = box(20, 40, 340, 255, '#fbeadb', { r: 16 }) + box(400, 40, 420, 255, '#fbeadb', { r: 16 });
    s += text(190, 28, 'Benign gland (two cell layers)', { anchor: 'middle', weight: 700, size: 15 });
    s += text(610, 28, 'Adenocarcinoma (small crowded glands, no basal layer)', { anchor: 'middle', weight: 700, size: 15 });
    const cx = 190, cy = 167;
    s += `<circle cx="${cx}" cy="${cy}" r="70" fill="#fff4f6" stroke="#e9a3b5"/>`;
    [[-20, -15], [15, 10], [-5, 25], [25, -20], [-30, 12], [5, -32]].forEach(([dx, dy]) => { s += `<circle cx="${cx + dx}" cy="${cy + dy}" r="3" fill="#e5738f" opacity=".7"/>`; });
    for (let k = 0; k < 20; k++) {
      const a = (k / 20) * 2 * Math.PI, deg = (a * 180) / Math.PI + 90;
      const x = cx + 88 * Math.cos(a), y = cy + 88 * Math.sin(a);
      s += `<rect x="-11" y="-18" width="22" height="36" rx="5" fill="#f4a6b8" stroke="#d77d95" transform="translate(${f(x)} ${f(y)}) rotate(${f(deg)})"/>`;
      s += `<circle cx="${f(cx + 97 * Math.cos(a))}" cy="${f(cy + 97 * Math.sin(a))}" r="4.5" fill="#7a2e62"/>`;
    }
    for (let k = 0; k < 24; k++) {
      const a = (k / 24) * 2 * Math.PI, x = cx + 113 * Math.cos(a), y = cy + 113 * Math.sin(a);
      s += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="12" ry="5" transform="rotate(${f((a * 180) / Math.PI + 90)} ${f(x)} ${f(y)})" fill="#7fa7e0" stroke="#4a6fa8"/>`;
    }
    const na = 0.62;
    s += `<circle cx="${f(cx + 103 * Math.cos(na))}" cy="${f(cy + 103 * Math.sin(na))}" r="8" fill="#f2c94c" stroke="#b8901c" stroke-width="1.5"/>`;
    s += text(cx, cy + 4, 'lumen', { anchor: 'middle', size: 12, italic: true, fill: '#b0607a', cls: 'x' });
    [[470, 110], [565, 88], [660, 118], [750, 95], [500, 205], [600, 190], [700, 215], [545, 258], [770, 250]].forEach(([gx, gy]) => {
      s += `<circle cx="${gx}" cy="${gy}" r="9" fill="#fff4f6"/>`;
      for (let k = 0; k < 9; k++) {
        const a = (k / 9) * 2 * Math.PI, x = gx + 20 * Math.cos(a), y = gy + 20 * Math.sin(a);
        s += `<circle cx="${f(x)}" cy="${f(y)}" r="9.5" fill="#f4a6b8" stroke="#d77d95"/><circle cx="${f(x)}" cy="${f(y)}" r="5" fill="#5a1f4a"/><circle cx="${f(x)}" cy="${f(y)}" r="1.8" fill="#ff4d4d"/>`;
      }
    });
    const leg = [['#7fa7e0', 'Basal cell (p63+, CK5/14+)'], ['#f4a6b8', 'Luminal cell (AR+, CK8/18+, PSA)'], ['#f2c94c', 'Neuroendocrine cell (CgA, SYP)'], ['#ff4d4d', 'Prominent nucleolus (cancer)']];
    const legX = [24, 212, 444, 650];
    leg.forEach(([c, l], k) => { const x = legX[k]; s += `<circle cx="${x}" cy="318" r="7" fill="${c}"/>` + text(x + 13, 322, l, { size: 11.5 }); });
    return svg(840, 335, 'Benign prostate gland compared with adenocarcinoma', s);
  }

  /* ---------- AR signaling pathway ---------- */
  function arPathway() {
    let s = '';
    s += box(200, 20, 600, 400, '#fff5ea', { r: 30, stroke: '#e0a96d', sw: 4 });
    s += text(222, 46, 'Prostate epithelial cell', { size: 13, weight: 700, dark: true });
    s += box(520, 150, 262, 250, '#efe7ff', { r: 40, stroke: '#9b7fd1', sw: 3 });
    s += text(540, 176, 'Nucleus', { size: 13, weight: 700, fill: '#6a4fb0', cls: 'x' });
    // sources
    s += box(10, 150, 160, 110, '#e8eefc', { stroke: '#7c9be0' });
    s += text(90, 176, ['Testes (LH-driven)', '→ testosterone', 'Adrenals (ACTH)', '→ DHEA precursors'], { anchor: 'middle', size: 12, dark: true, lh: 20 });
    s += pill(10, 116, 160, '✕ ADT: ↓ testicular T');
    s += pill(10, 270, 160, '✕ Abiraterone: CYP17A1');
    s += line(170, 205, 226, 205, { arrow: true });
    // T -> DHT
    s += `<circle cx="250" cy="205" r="20" fill="#ffd27a" stroke="#d69e2e"/>` + text(250, 210, 'T', { anchor: 'middle', size: 14, weight: 700, dark: true });
    s += line(272, 205, 344, 205, { arrow: true });
    s += text(308, 192, '5α-reductase', { anchor: 'middle', size: 11, weight: 700, dark: true });
    s += text(308, 228, '(SRD5A2)', { anchor: 'middle', size: 10.5, dark: true });
    s += `<circle cx="370" cy="205" r="23" fill="#ff9f5a" stroke="#d9772b"/>` + text(370, 210, 'DHT', { anchor: 'middle', size: 13, weight: 700, dark: true });
    s += pill(258, 142, 150, '✕ 5-ARIs (finasteride)');
    // AR inactive
    s += line(370, 229, 370, 284, { arrow: true });
    s += text(378, 262, 'binds LBD', { size: 11, dark: true });
    s += `<circle cx="326" cy="296" r="13" fill="#c9ced6" stroke="#9aa1ad"/><circle cx="414" cy="296" r="13" fill="#c9ced6" stroke="#9aa1ad"/>`;
    s += text(326, 300, 'HSP', { anchor: 'middle', size: 9, weight: 700, dark: true }) + text(414, 300, 'HSP', { anchor: 'middle', size: 9, weight: 700, dark: true });
    s += `<ellipse cx="370" cy="312" rx="36" ry="23" fill="#6fb1a0" stroke="#3f8a77"/>` + text(370, 317, 'AR', { anchor: 'middle', size: 14, weight: 700, dark: true });
    s += text(370, 352, 'AR + HSP90 (inactive)', { anchor: 'middle', size: 11.5, dark: true });
    s += pill(212, 372, 296, '✕ Enzalutamide / apalutamide / darolutamide');
    // translocation
    s += line(408, 318, 582, 322, { arrow: true });
    s += text(474, 292, ['HSPs released,', 'dimer → nucleus'], { anchor: 'middle', size: 11, dark: true, lh: 14 });
    // DNA + dimer
    s += `<path d="M545,348 C575,338 595,358 625,348 S675,338 705,348 S745,358 765,348" fill="none" stroke="#5b6b8c" stroke-width="3"/>`;
    s += `<path d="M545,356 C575,366 595,346 625,356 S675,366 705,356 S745,346 765,356" fill="none" stroke="#5b6b8c" stroke-width="3"/>`;
    s += `<ellipse cx="610" cy="326" rx="24" ry="18" fill="#2f9b84" stroke="#1f6e5c"/><ellipse cx="656" cy="326" rx="24" ry="18" fill="#2f9b84" stroke="#1f6e5c"/>`;
    s += text(610, 331, 'AR', { anchor: 'middle', size: 12, weight: 700, fill: '#fff', cls: 'x' }) + text(656, 331, 'AR', { anchor: 'middle', size: 12, weight: 700, fill: '#fff', cls: 'x' });
    s += text(633, 382, 'ARE (androgen response element)', { anchor: 'middle', size: 11, weight: 700, fill: '#4a3a80', cls: 'x' });
    s += box(568, 268, 130, 26, '#ffffff', { r: 13, stroke: '#9b7fd1' }) + text(633, 285, 'Coactivators, FOXA1', { anchor: 'middle', size: 11, dark: true });
    s += line(633, 268, 633, 244, { arrow: true });
    s += box(542, 188, 222, 54, '#ffffff', { r: 10, stroke: '#9b7fd1' });
    s += text(653, 207, 'Target genes ↑', { anchor: 'middle', size: 12, weight: 700, dark: true });
    s += text(653, 226, 'KLK3 (PSA) · TMPRSS2 · FKBP5 · NKX3-1', { anchor: 'middle', size: 10.5, dark: true });
    // PSA secretion
    s += line(720, 188, 720, 8, { arrow: true, color: '#d9772b' });
    s += text(728, 80, ['PSA secreted', '→ lumen / serum'], { size: 11.5, weight: 700, fill: '#c2621d', cls: 'x', lh: 15 });
    return svg(820, 430, 'Androgen receptor signaling pathway', s);
  }

  /* ---------- AR protein domains + AR-V7 ---------- */
  function arDomains() {
    const X = aa => 110 + aa * (600 / 919);
    let s = '';
    const bar = (y, segs) => segs.map(([a, b, fill, label, dark]) =>
      box(X(a), y, X(b) - X(a), 36, fill, { r: 4 }) + (label ? text((X(a) + X(b)) / 2, y + 23, label, { anchor: 'middle', size: 12, weight: 700, fill: dark ? DARK : '#fff', cls: 'x' }) : '')).join('');
    s += text(98, 98, 'AR-FL', { anchor: 'end', size: 13, weight: 700 }) + text(98, 113, '~919 aa', { anchor: 'end', size: 11, cls: 'dg-muted' });
    s += bar(76, [[1, 555, '#3a86c8', 'NTD (exon 1) · AF-1 transactivation'], [556, 623, '#f2a71b', 'DBD', true], [624, 669, '#adb5bd', 'H', true], [670, 919, '#e76f2e', 'LBD (ex 4–8) · AF-2']]);
    [[702, 'L702H', 46], [742, 'W742C', 28], [877, 'H875Y · F877L · T878A', 46]].forEach(([aa, lab, ly]) => {
      s += line(X(aa), 76, X(aa), ly + 6, { color: '#b42318' }) + `<circle cx="${f(X(aa))}" cy="${ly + 6}" r="4" fill="#b42318"/>`;
      s += text(X(aa), ly, lab, { anchor: 'middle', size: 11.5, weight: 700, fill: '#b42318', cls: 'x' });
    });
    s += text(110, 136, 'exon 1', { size: 10.5, cls: 'dg-muted' }) + text(X(556), 136, 'ex 2–3', { size: 10.5, cls: 'dg-muted' }) + text(X(680), 136, 'ex 4–8', { size: 10.5, cls: 'dg-muted' });
    s += text(98, 192, 'AR-V7', { anchor: 'end', size: 13, weight: 700 }) + text(98, 207, 'splice variant', { anchor: 'end', size: 11, cls: 'dg-muted' });
    s += bar(170, [[1, 555, '#3a86c8', 'NTD (exon 1) · AF-1'], [556, 623, '#f2a71b', 'DBD', true]]);
    s += box(X(623), 170, 26, 36, '#8b5cf6', { r: 4 }) + text(X(623) + 13, 193, 'CE3', { anchor: 'middle', size: 10, weight: 700, fill: '#fff', cls: 'x' });
    s += box(X(670), 170, X(919) - X(670), 36, 'none', { r: 4, stroke: GRAY, dash: true });
    s += text((X(670) + X(919)) / 2, 193, 'no LBD', { anchor: 'middle', size: 12, italic: true, cls: 'dg-muted' });
    s += text(110, 240, 'AR-V7 keeps the DNA-binding & transactivation domains but lacks the LBD, so it is constitutively active and ligand-independent.', { size: 12 });
    s += text(110, 258, 'Drugs that work through the LBD (enzalutamide, and androgen depletion with ADT/abiraterone) cannot switch it off.', { size: 12 });
    s += text(110, 276, 'Red marks: LBD point mutations selected under therapy (covered in the Disease Progression branch).', { size: 12, cls: 'dg-muted' });
    return svg(820, 290, 'Androgen receptor domains and AR-V7', s);
  }

  /* ---------- Disease progression stages ---------- */
  function progression() {
    const st = [
      ['Normal epithelium', ['Intact basal layer', 'AR-regulated growth'], '#d8f3dc'],
      ['HGPIN', ['Atypical luminal cells', 'basal layer retained', '(precursor lesion)'], '#fff3bf'],
      ['Localized PCa', ['Basal layer lost', 'Organ-confined (T1–T2)', 'Curable: surgery / RT'], '#ffe5b4'],
      ['Locally advanced', ['Extraprostatic / SV', 'invasion (T3–T4)', '± nodes (N1)'], '#ffd6a5'],
      ['Biochemical recurrence', ['Rising PSA after', 'local therapy;', 'no visible mets'], '#ffc9b9'],
      ['mHSPC', ['Metastatic hormone-', 'sensitive (bone, LN)', 'Responds to ADT'], '#fbb1bd'],
      ['CRPC (nm → m)', ['Progresses despite', 'castrate T (<50 ng/dL)', 'Usually still AR-driven'], '#f28482'],
      ['NEPC / AR-indifferent', ['Lineage plasticity', 'RB1 / TP53 loss', 'AR-low, low PSA'], '#d7b8ff']
    ];
    const pos = [[20, 30], [222, 30], [424, 30], [626, 30], [626, 210], [424, 210], [222, 210], [20, 210]];
    const W = 178, H = 108;
    let s = '';
    st.forEach(([t, lines, c], k) => {
      const [x, y] = pos[k];
      s += box(x, y, W, H, c, { r: 14, stroke: 'rgba(0,0,0,.12)' });
      s += text(x + 14, y + 22, `${k + 1}`, { size: 11, weight: 700, fill: 'rgba(0,0,0,.45)', cls: 'x' });
      s += text(x + W / 2, y + 30, t, { anchor: 'middle', size: 14, weight: 700, dark: true });
      s += text(x + W / 2, y + 54, lines, { anchor: 'middle', size: 11.5, dark: true, lh: 16 });
    });
    for (let k = 0; k < 3; k++) s += line(pos[k][0] + W + 2, 84, pos[k + 1][0] - 4, 84, { arrow: true, w: 2 });
    s += line(715, 140, 715, 206, { arrow: true, w: 2 });
    for (let k = 4; k < 7; k++) s += line(pos[k][0] - 2, 264, pos[k + 1][0] + W + 4, 264, { arrow: true, w: 2 });
    s += text(722, 178, 'local therapy', { size: 11, italic: true, cls: 'dg-muted' });
    s += box(20, 334, 784, 12, 'url(#gradAR)', { r: 6 });
    s += `<defs><linearGradient id="gradAR" x1="0" x2="1"><stop offset="0" stop-color="#2f9e44"/><stop offset=".55" stop-color="#f08c00"/><stop offset=".85" stop-color="#e03131"/><stop offset="1" stop-color="#7048e8"/></linearGradient></defs>`;
    s += text(20, 364, 'Androgen-dependent', { size: 11.5, weight: 700, cls: 'dg-muted' });
    s += text(804, 364, 'AR-independent', { anchor: 'end', size: 11.5, weight: 700, cls: 'dg-muted' });
    s += text(412, 364, 'castration-resistant, AR re-activated', { anchor: 'middle', size: 11.5, weight: 700, cls: 'dg-muted' });
    return svg(824, 372, 'Prostate cancer progression stages', s);
  }

  /* ---------- PSA & tumor burden over time ---------- */
  function psaCurve() {
    let s = '';
    s += line(60, 270, 785, 270, { arrow: true, w: 1.8 }) + line(60, 270, 60, 30, { arrow: true, w: 1.8 });
    s += text(785, 288, 'time →', { anchor: 'end', size: 12, cls: 'dg-muted' });
    s += `<text transform="translate(40 150) rotate(-90)" text-anchor="middle" font-size="12" class="dg-muted">level</text>`;
    const ev = [[150, 'Surgery', 44], [262, 'BCR', 60], [322, 'ADT', 44], [432, 'CRPC', 60], [502, 'ARPI', 44], [652, 'NEPC transformation', 60]];
    ev.forEach(([x, l, y]) => { s += line(x, y + 8, x, 268, { dash: true, w: 1.2 }) + text(x, y, l, { anchor: 'middle', size: 12, weight: 700 }); });
    const psa = [[70, 215], [110, 196], [148, 180], [165, 262], [232, 262], [262, 250], [292, 234], [320, 214], [345, 255], [400, 258], [432, 244], [462, 224], [500, 194], [525, 236], [560, 241], [592, 214], [622, 180], [650, 166], [690, 172], [730, 180], [770, 186]];
    const tb = [[70, 238], [148, 228], [165, 262], [232, 259], [320, 240], [345, 250], [400, 250], [500, 214], [525, 226], [560, 226], [640, 172], [700, 112], [770, 48]];
    const pts = a => a.map(p => p.join(',')).join(' ');
    s += `<polyline points="${pts(tb)}" fill="none" stroke="#7048e8" stroke-width="2.5" stroke-dasharray="7 5"/>`;
    s += `<polyline points="${pts(psa)}" fill="none" stroke="#e8590c" stroke-width="3" stroke-linejoin="round"/>`;
    s += box(60, 278, 262, 14, '#b2f2bb', { r: 3 }) + box(322, 278, 463, 14, '#dee2e6', { r: 3 });
    s += text(191, 289, 'normal testosterone', { anchor: 'middle', size: 10.5, dark: true }) + text(553, 289, 'castrate testosterone (ADT continued throughout)', { anchor: 'middle', size: 10.5, dark: true });
    s += line(80, 314, 112, 314, { color: '#e8590c', w: 3 }) + text(118, 318, 'serum PSA', { size: 12 });
    s += `<line x1="230" y1="314" x2="262" y2="314" stroke="#7048e8" stroke-width="2.5" stroke-dasharray="7 5"/>` + text(268, 318, 'tumor burden', { size: 12 });
    s += text(400, 318, 'Note: in NEPC the tumor grows while PSA stays low (AR signaling lost).', { size: 12, cls: 'dg-muted' });
    return svg(820, 330, 'Typical PSA trajectory through disease states', s);
  }

  /* ---------- Gleason patterns ---------- */
  function gleason() {
    let s = '';
    const panels = [[20, 'Pattern 3', 'Discrete, well-formed glands'], [282, 'Pattern 4', 'Fused, cribriform, poorly formed'], [544, 'Pattern 5', 'Sheets, cords, single cells, necrosis']];
    panels.forEach(([x, t, d]) => {
      s += box(x, 36, 240, 180, '#fbeadb', { r: 14, stroke: 'rgba(0,0,0,.1)' });
      s += text(x + 120, 26, t, { anchor: 'middle', size: 15, weight: 700 });
      s += text(x + 120, 238, d, { anchor: 'middle', size: 12, cls: 'dg-muted' });
    });
    const G = (x, y, r) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="#fff4f6" stroke="#d77d95" stroke-width="${f(r * 0.45)}"/>`;
    let R = rng(7);
    for (let gx = 0; gx < 5; gx++) for (let gy = 0; gy < 4; gy++) {
      s += G(48 + gx * 46 + (R() - 0.5) * 12, 62 + gy * 42 + (R() - 0.5) * 10, 9 + R() * 5);
    }
    // pattern 4: cribriform + fused
    s += `<circle cx="345" cy="110" r="46" fill="#f4a6b8" stroke="#d77d95" stroke-width="2"/>`;
    R = rng(11);
    [[330, 92], [355, 88], [372, 108], [345, 115], [322, 120], [360, 135], [336, 140], [318, 100]].forEach(([x, y]) => { s += `<circle cx="${x}" cy="${y}" r="${f(5 + R() * 3)}" fill="#fff4f6"/>`; });
    s += `<path d="M410,70 q20,-12 38,2 q18,-10 34,6 q10,16 -6,26 q-16,8 -30,-2 q-18,10 -34,-4 q-14,-14 -2,-28z" fill="#f4a6b8" stroke="#d77d95" stroke-width="2"/>`;
    s += `<circle cx="428" cy="82" r="5" fill="#fff4f6"/><circle cx="460" cy="86" r="5" fill="#fff4f6"/>`;
    R = rng(5);
    for (let k = 0; k < 9; k++) { const x = 400 + R() * 100, y = 140 + R() * 60; s += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(6 + R() * 3)}" fill="#f4a6b8" stroke="#d77d95"/>`; }
    // pattern 5: sheet with comedonecrosis + single cells
    s += `<circle cx="610" cy="105" r="48" fill="#f4a6b8" stroke="#d77d95" stroke-width="2"/><circle cx="610" cy="105" r="18" fill="#c9bcbc"/>`;
    R = rng(3);
    for (let k = 0; k < 10; k++) { s += `<circle cx="${f(598 + R() * 24)}" cy="${f(93 + R() * 24)}" r="1.6" fill="#6b5b5b"/>`; }
    for (let k = 0; k < 55; k++) { const x = 560 + R() * 210, y = 50 + R() * 155; if ((x - 610) ** 2 + (y - 105) ** 2 < 56 ** 2) continue; s += `<circle cx="${f(x)}" cy="${f(y)}" r="3.4" fill="#5a1f4a"/>`; }
    s += text(610, 172, 'comedonecrosis', { anchor: 'middle', size: 10.5, italic: true, dark: true });
    s += line(130, 262, 690, 262, { arrow: true, w: 2 });
    s += text(410, 282, 'increasing architectural disorder → worse prognosis', { anchor: 'middle', size: 12, weight: 700, cls: 'dg-muted' });
    return svg(804, 292, 'Gleason patterns 3, 4 and 5', s);
  }

  /* ---------- TMPRSS2–ERG fusion ---------- */
  function fusion() {
    let s = '';
    const flag = (x, y, c) => `<path d="M${x},${y} v-24 h-20" fill="none" stroke="${c}" stroke-width="2.5" marker-end="url(#dg-arrow)"/>`;
    s += text(60, 30, 'Chromosome 21q22.2–22.3 (both genes transcribed in the same direction, ~3 Mb apart)', { size: 12.5, weight: 700 });
    s += line(60, 80, 760, 80, { w: 3, color: '#9aa1ad' });
    s += box(120, 66, 130, 28, '#e63946', { r: 5 }) + box(250, 66, 70, 28, '#f4a3a8', { r: 5 });
    s += box(500, 66, 110, 28, '#a8d0e6', { r: 5 }) + box(610, 66, 52, 28, '#1d6fa5', { r: 5 });
    s += text(185, 85, 'ERG 3′ exons', { anchor: 'middle', size: 11.5, weight: 700, fill: '#fff', cls: 'x' }) + text(285, 85, "5′ ex", { anchor: 'middle', size: 11, dark: true });
    s += text(555, 85, 'TMPRSS2 3′', { anchor: 'middle', size: 11, dark: true }) + text(636, 85, 'ex1', { anchor: 'middle', size: 11, weight: 700, fill: '#fff', cls: 'x' });
    s += flag(320, 66, GRAY) + flag(662, 66, '#1d6fa5');
    s += text(668, 44, ['androgen-responsive', 'promoter'], { size: 11, lh: 14, weight: 700, fill: '#1d6fa5', cls: 'x' });
    s += `<path d="M250,104 v10 h360 v-10" fill="none" stroke="#e03131" stroke-width="2"/>`;
    s += text(430, 132, 'region lost by interstitial deletion (or rearranged by insertion/translocation)', { anchor: 'middle', size: 11.5, fill: '#c92a2a', cls: 'x' });
    s += line(430, 142, 430, 182, { arrow: true, w: 2 });
    s += line(200, 214, 560, 214, { w: 3, color: '#9aa1ad' });
    s += box(270, 200, 130, 28, '#e63946', { r: 5 }) + box(400, 200, 52, 28, '#1d6fa5', { r: 5 });
    s += text(335, 219, 'ERG 3′ exons', { anchor: 'middle', size: 11.5, weight: 700, fill: '#fff', cls: 'x' }) + text(426, 219, 'ex1', { anchor: 'middle', size: 11, weight: 700, fill: '#fff', cls: 'x' });
    s += flag(452, 200, '#1d6fa5');
    s += text(250, 210, ['ERG coding region', '(ETS transcription factor)'], { anchor: 'end', size: 11, lh: 14 });
    s += text(476, 210, ['TMPRSS2 5′ UTR +', 'androgen-responsive promoter'], { size: 11, lh: 14 });
    s += text(410, 262, 'Result: androgens → AR → TMPRSS2 promoter → ERG overexpression → invasion, altered AR cistrome', { anchor: 'middle', size: 12.5, weight: 700 });
    return svg(820, 275, 'TMPRSS2-ERG gene fusion', s);
  }

  /* ---------- Cell-line spectrum ---------- */
  function cellSpectrum() {
    const C = { normal: '#b7e4c7', ln: '#a5c8ff', bone: '#ffd6a5', brain: '#ffadad', derived: '#e2d6ff' };
    const cols = [
      [['Non-malignant /', 'immortalized'], [['RWPE-1', 'normal'], ['PNT1A', 'normal']]],
      [['Androgen-', 'sensitive'], [['LNCaP', 'ln'], ['LAPC4', 'ln'], ['VCaP', 'bone'], ['MDA PCa 2b', 'bone']]],
      [['Castration-resistant', '(still AR-driven)'], [['C4-2 / C4-2B', 'derived'], ['22Rv1', 'derived'], ['LNCaP95 / abl', 'derived']]],
      [['AR-negative', '(AR-null adenocarcinoma)'], [['PC-3', 'bone'], ['PC-3M', 'derived'], ['DU145', 'brain']]],
      [['Neuroendocrine', '(NEPC)'], [['NCI-H660', 'derived']]]
    ];
    let s = `<defs><linearGradient id="gradSp" x1="0" x2="1"><stop offset="0" stop-color="#2f9e44"/><stop offset=".3" stop-color="#74b816"/><stop offset=".55" stop-color="#f08c00"/><stop offset=".8" stop-color="#e03131"/><stop offset="1" stop-color="#7048e8"/></linearGradient></defs>`;
    s += box(20, 20, 780, 12, 'url(#gradSp)', { r: 6 });
    s += text(20, 52, 'less aggressive / AR-dependent', { size: 11, cls: 'dg-muted' }) + text(800, 52, 'more aggressive / AR-independent', { anchor: 'end', size: 11, cls: 'dg-muted' });
    cols.forEach(([head, lines], k) => {
      const cx = 98 + k * 156;
      s += text(cx, 82, head, { anchor: 'middle', size: 12.5, weight: 700, lh: 16 });
      lines.forEach(([name, cat], j) => {
        const y = 118 + j * 38;
        s += box(cx - 66, y, 132, 28, C[cat], { r: 14, stroke: 'rgba(0,0,0,.18)', dash: cat === 'derived' });
        s += text(cx, y + 19, name, { anchor: 'middle', size: 12.5, weight: 700, dark: true });
      });
    });
    const leg = [['ln', 'Lymph-node metastasis'], ['bone', 'Bone metastasis'], ['brain', 'Brain metastasis'], ['derived', 'Subline / xenograft-derived / other'], ['normal', 'Normal epithelium']];
    let x = 20;
    leg.forEach(([c, l]) => { s += box(x, 290, 18, 14, C[c], { r: 4, stroke: 'rgba(0,0,0,.2)', dash: c === 'derived' }) + text(x + 24, 302, l, { size: 11.5 }); x += 24 + l.length * 6.4 + 22; });
    return svg(820, 315, 'Prostate cancer cell lines along the disease spectrum', s);
  }

  /* ---------- Cell-line lineage tree ---------- */
  function cellLineage() {
    let s = '';
    const node = (x, y, name, sub, c) => box(x, y, 124, 28, c, { r: 8, stroke: 'rgba(0,0,0,.18)' }) + text(x + 62, y + 19, name, { anchor: 'middle', size: 12.5, weight: 700, dark: true }) + (sub ? text(x + 62, y + 42, sub, { anchor: 'middle', size: 10.5, cls: 'dg-muted' }) : '');
    const edge = (x1, y1, x2, y2) => `<path d="M${x1},${y1} H${(x1 + x2) / 2} V${y2} H${x2 - 3}" fill="none" stroke="${GRAY}" stroke-width="1.6" marker-end="url(#dg-arrow)"/>`;
    s += edge(154, 54, 200, 54) + edge(154, 54, 200, 109) + edge(154, 54, 200, 164) + edge(324, 54, 370, 54) + edge(494, 54, 540, 54);
    s += edge(154, 219, 200, 219) + edge(324, 219, 370, 219) + edge(664, 164, 690, 164);
    s += node(30, 40, 'LNCaP', 'lymph node met, 1977', '#a5c8ff');
    s += node(200, 40, 'C4', 'grown in castrated mice', '#e2d6ff');
    s += node(370, 40, 'C4-2', 'castration-resistant', '#e2d6ff');
    s += node(540, 40, 'C4-2B', 'isolated from bone met', '#e2d6ff');
    s += node(200, 95, 'LNCaP-abl', 'long-term androgen ablation', '#e2d6ff');
    s += node(200, 150, 'LNCaP95', 'androgen-deprived, AR-V7+', '#e2d6ff');
    s += node(30, 205, 'CWR22', 'primary-tumor xenograft', '#ffe8cc');
    s += node(200, 205, 'CWR22R', 'relapsed after castration', '#ffe8cc');
    s += node(370, 205, '22Rv1', 'AR-V7+, AR H875Y', '#e2d6ff');
    s += node(540, 150, 'PC-3', 'bone met, AR-negative', '#ffd6a5');
    s += node(690, 150, 'PC-3M', 'highly metastatic', '#e2d6ff');
    return svg(830, 262, 'Lineage of common derived prostate cancer cell lines', s);
  }

  return { zones, gland, arPathway, arDomains, progression, psaCurve, gleason, fusion, cellSpectrum, cellLineage };
})();
