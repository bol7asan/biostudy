'use strict';
/* Prostate cancer models: cell-line map + model ladder (uses the IMM helpers from diagram-immuno.js) */

/* ---------- Model ladder: easy -> realistic ---------- */
DIAGRAMS.modelLadder = function () {
  const { t, box, svg } = IMM;
  const mouse = (cx, cy, tum, col, stroke) =>
    `<path d="M${cx + 29},${cy - 2} q22,-4 26,-22" fill="none" stroke="${stroke}" stroke-width="3" stroke-linecap="round"/>` +
    `<ellipse cx="${cx}" cy="${cy}" rx="30" ry="16" fill="${col}" stroke="${stroke}" stroke-width="2"/>` +
    `<circle cx="${cx - 30}" cy="${cy - 3}" r="11" fill="${col}" stroke="${stroke}" stroke-width="2"/>` +
    `<circle cx="${cx - 25}" cy="${cy - 15}" r="6" fill="${col}" stroke="${stroke}" stroke-width="2"/>` +
    `<circle cx="${cx - 35}" cy="${cy - 5}" r="1.8" fill="#333"/>` +
    (tum ? `<circle cx="${cx + 8}" cy="${cy - 17}" r="8" fill="#e0752d" stroke="#a8501a" stroke-width="1.6"/>` : '');
  const steps = [
    { x: 20, T: 150, c: '#eef4ff', s: '#3b74ad', name: '1 · Cell line', b: ['cells in a plastic dish', 'cheap, fast, one cell type', 'LNCaP, PC-3 …'], bad: true },
    { x: 235, T: 115, c: '#f4eeff', s: '#7a52b8', name: '2 · Organoid', b: ['3D mini-glands in a gel', 'keeps gland structure', 'from mice or patients'], bad: true },
    { x: 450, T: 80, c: '#fff6e8', s: '#c98a1f', name: '3 · Xenograft', b: ['human cells in a mouse', 'a real body, full tumour', 'host has no immune system'], bad: true },
    { x: 665, T: 45, c: '#eaf7ef', s: '#2f9e5a', name: '4 · GEMM / syngeneic', b: ['mouse gene-edited tumour', 'or mouse cells, mouse host', 'immune system works'], bad: false }
  ];
  let s = '';
  steps.forEach((p, i) => {
    const cx = p.x + 97, T = p.T;
    s += box(p.x, T, 195, 190, p.c, p.s);
    if (i === 0) {
      s += `<ellipse cx="${cx}" cy="${T + 46}" rx="38" ry="13" fill="#dbeafe" stroke="${p.s}" stroke-width="2"/>`;
      [[-18, 0], [-6, 4], [8, -2], [20, 3], [0, -5]].forEach(([dx, dy]) => s += `<circle cx="${cx + dx}" cy="${T + 46 + dy}" r="4" fill="${p.s}" opacity="0.55"/>`);
    } else if (i === 1) {
      [[0, -14], [13, -7], [13, 8], [0, 15], [-13, 8], [-13, -7]].forEach(([dx, dy]) => s += `<circle cx="${cx + dx}" cy="${T + 40 + dy}" r="9.5" fill="#e6dcfa" stroke="${p.s}" stroke-width="1.8"/>`);
      s += `<circle cx="${cx}" cy="${T + 40}" r="6" fill="#fff" stroke="${p.s}" stroke-width="1.4"/>`;
    } else {
      s += mouse(cx - 8, T + 46, i === 2, i === 2 ? '#e6e9ef' : '#e6e9ef', i === 2 ? '#7c8799' : '#2f9e5a');
      if (i === 3) [[34, -14], [44, 0], [-4, -26], [40, 18]].forEach(([dx, dy]) => s += `<circle cx="${cx + dx}" cy="${T + 40 + dy}" r="4" fill="#2f9e5a"/>`);
    }
    s += t(cx, T + 92, p.name, { size: 14, weight: 800, fill: p.s, cls: 'x' });
    p.b.forEach((l, j) => s += t(cx, T + 112 + j * 16, l, { size: 11.5 }));
    s += box(p.x + 14, T + 156, 167, 22, p.bad ? '#fde8e8' : '#dcf3e5', p.bad ? '#d64545' : '#2f9e5a', 11);
    s += t(cx, T + 171, p.bad ? 'no working immune system' : 'immune cells present ✓', { size: 11, weight: 700, fill: p.bad ? '#b02a2a' : '#1f7a45', cls: 'x' });
  });
  /* climbing dot */
  s += `<path id="mlPath" d="M117,136 L332,101 L547,66 L762,31" fill="none" stroke="none"/>`;
  s += `<circle r="7" fill="#e0752d"><animateMotion dur="5s" repeatCount="indefinite"><mpath href="#mlPath"/></animateMotion></circle>`;
  /* axis */
  s += `<line x1="40" y1="372" x2="840" y2="372" stroke="${IMM.G}" stroke-width="2" marker-end="url(#im-ar)"/>`;
  s += t(40, 392, 'EASY · CHEAP · FAST', { size: 12, weight: 800, anchor: 'start', fill: '#3b74ad', cls: 'x' });
  s += t(840, 392, 'MORE REALISTIC · SLOWER · COSTLY', { size: 12, weight: 800, anchor: 'end', fill: '#1f7a45', cls: 'x' });
  return svg(880, 404, 'Ladder of prostate cancer models from cell line to organoid to xenograft to genetically engineered mouse', s);
};

/* ---------- Cell-line map: the AR spectrum ---------- */
DIAGRAMS.lineMap = function () {
  const { t, box, svg } = IMM;
  let s = '';
  /* spectrum bar */
  s += `<rect x="40" y="30" width="335" height="30" rx="8" fill="#dbeafe" stroke="#3b74ad" stroke-width="1.6"/>`;
  s += `<rect x="375" y="30" width="170" height="30" fill="#ffe8c2" stroke="#c98a1f" stroke-width="1.6"/>`;
  s += `<rect x="545" y="30" width="295" height="30" rx="8" fill="#e6e9ef" stroke="#7c8799" stroke-width="1.6"/>`;
  s += t(207, 50, 'AR-DEPENDENT', { size: 13, weight: 800, fill: '#1d4f82', cls: 'x' });
  s += t(460, 50, 'AR ON, DRUG-RESISTANT', { size: 11, weight: 800, fill: '#8a5a00', cls: 'x' });
  s += t(692, 50, 'AR-NEGATIVE', { size: 13, weight: 800, fill: '#4a5568', cls: 'x' });
  s += t(40, 22, 'disease depends on androgen  →  disease has escaped it', { size: 12, anchor: 'start', italic: true, fill: '#7c8799', cls: 'x' });
  s += `<circle r="5" cy="72" fill="#e0752d"><animate attributeName="cx" values="48;832;48" dur="8s" repeatCount="indefinite"/></circle>`;
  const lines = [
    { x: 130, n: 'LNCaP', f: '#dbeafe', k: '#3b74ad', r: ['lymph node', 'AR (T877A mutant)', 'PTEN-null'] },
    { x: 290, n: 'VCaP', f: '#dbeafe', k: '#3b74ad', r: ['vertebra (bone)', 'AR amplified', 'TMPRSS2–ERG'] },
    { x: 460, n: '22Rv1', f: '#ffe8c2', k: '#c98a1f', r: ['relapsed xenograft', 'AR-V7 present', 'relatively resistant'] },
    { x: 640, n: 'PC-3', f: '#e6e9ef', k: '#7c8799', r: ['bone', 'no AR, no PSA', 'PTEN + TP53 lost'] },
    { x: 780, n: 'DU145', f: '#e6e9ef', k: '#7c8799', r: ['brain', 'no AR, no PSA', 'RB1 loss'] }
  ];
  lines.forEach(l => {
    s += `<circle cx="${l.x}" cy="130" r="40" fill="${l.f}" stroke="${l.k}" stroke-width="2.4"/>`;
    s += t(l.x, 135, l.n, { size: 14, weight: 800 });
    l.r.forEach((x, j) => s += t(l.x, 200 + j * 17, x, { size: 12, weight: j === 0 ? 700 : 400 }));
  });
  /* derived / extra lines */
  s += `<line x1="130" y1="258" x2="130" y2="298" stroke="${IMM.G}" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#im-ar)"/>`;
  s += box(78, 302, 104, 30, '#ffe8c2', '#c98a1f', 15) + t(130, 322, 'C4-2', { size: 13, weight: 800, fill: '#8a5a00', cls: 'x' });
  s += t(130, 352, ['LNCaP grown in castrated', 'mice → castration-resistant'], { size: 11, fill: '#7c8799', cls: 'x' });
  s += box(640, 302, 200, 30, '#f4eeff', '#7a52b8', 15) + t(740, 322, 'NCI-H660', { size: 13, weight: 800, fill: '#5b3a94', cls: 'x' });
  s += t(740, 352, ['AR-negative neuroendocrine', 'line (NEPC model)'], { size: 11, fill: '#7c8799', cls: 'x' });
  s += t(460, 312, ['Normal-like controls:', 'RWPE-1 · PNT2'], { size: 11, fill: '#7c8799', cls: 'x' });
  return svg(880, 385, 'Prostate cancer cell lines arranged from androgen-dependent to AR-negative', s);
};
