'use strict';
/* Immunology diagrams, part 2: animated schematics.
   Every CSS class is prefixed per-diagram so styles never leak between inline SVGs. */

/* ---------- 4. Three signals of T cell activation (highlight animation) ---------- */
DIAGRAMS.threeSignals = function () {
  const { t, box, cell, dend, svg } = IMM;
  const CY = 180;
  const BX = 352, BW = 178;                 /* label box geometry */
  const rows = [CY - 96, CY + 20, CY + 116]; /* y of each label box */
  let s = '';
  s += t(44, 28, 'All three must arrive. Watch the highlight move 1 → 2 → 3.', { size: 12.5, italic: true, anchor: 'start', cls: 'dg-muted' });
  /* the two cells */
  s += dend(140, CY, 40, '#ffe8c2', '#c98a1f');
  s += t(140, CY + 96, 'Dendritic cell', { size: 13.5, weight: 700 });
  s += t(140, CY + 114, 'the teacher', { size: 11.5, italic: true, cls: 'dg-muted' });
  s += cell(720, CY, 40, '#cfe3f7', '#2f6ba3');
  s += t(720, CY + 96, 'T cell', { size: 13.5, weight: 700 });
  s += t(720, CY + 114, 'the student', { size: 11.5, italic: true, cls: 'dg-muted' });
  /* --- signal 1: peptide-MHC meets TCR --- */
  const y1 = CY - 50;
  s += `<path d="M186,${y1} L232,${y1}" stroke="#1d4f82" stroke-width="5" stroke-linecap="round"/>`;
  s += `<rect x="232" y="${y1 - 8}" width="46" height="16" rx="7" fill="#1d4f82"/>`;
  s += `<rect x="244" y="${y1 - 21}" width="24" height="11" rx="5" fill="#e05252"/>`;
  s += `<path d="M676,${y1} L636,${y1}" stroke="#2f6ba3" stroke-width="5" stroke-linecap="round"/>`;
  s += `<path d="M636,${y1 - 15} L636,${y1 + 15}" stroke="#2f6ba3" stroke-width="5" stroke-linecap="round"/>`;
  s += `<line x1="282" y1="${y1 - 4}" x2="630" y2="${y1 - 4}" stroke="#e05252" stroke-width="2.5" stroke-dasharray="6 5"/>`;
  s += t(238, y1 + 30, 'peptide + MHC', { size: 11, anchor: 'start', cls: 'dg-muted' });
  s += t(626, y1 - 26, 'TCR', { size: 11, anchor: 'end', cls: 'dg-muted' });
  s += box(BX, rows[0], BW, 46, '#ffe3e3', '#e05252', 12);
  s += t(BX + BW / 2, rows[0] + 20, 'SIGNAL 1 · WHO?', { weight: 800, size: 13.5, fill: '#b42318', cls: 'x' });
  s += t(BX + BW / 2, rows[0] + 37, 'peptide-MHC meets TCR', { size: 11.5, fill: '#b42318', cls: 'x' });
  /* --- signal 2: co-stimulation --- */
  const y2 = CY + 6;
  s += `<path d="M186,${y2} L232,${y2}" stroke="#2f9e5a" stroke-width="5" stroke-linecap="round"/>`;
  s += `<rect x="232" y="${y2 - 8}" width="44" height="16" rx="7" fill="#2f9e5a"/>`;
  s += `<rect x="636" y="${y2 - 8}" width="42" height="16" rx="7" fill="#2f9e5a"/>`;
  s += `<path d="M678,${y2} L684,${y2}" stroke="#2f9e5a" stroke-width="5" stroke-linecap="round"/>`;
  s += `<line x1="280" y1="${y2}" x2="632" y2="${y2}" stroke="#2f9e5a" stroke-width="2.5" stroke-dasharray="6 5"/>`;
  s += t(300, y2 - 11, 'CD80 / CD86', { size: 11, anchor: 'start', cls: 'dg-muted' });
  s += t(614, y2 - 11, 'CD28', { size: 11, anchor: 'end', cls: 'dg-muted' });
  s += box(BX, rows[1], BW, 46, '#d8f5e0', '#2f9e5a', 12);
  s += t(BX + BW / 2, rows[1] + 20, 'SIGNAL 2 · GO!', { weight: 800, size: 13.5, fill: '#1b6b3a', cls: 'x' });
  s += t(BX + BW / 2, rows[1] + 37, 'CD80/86 meets CD28', { size: 11.5, fill: '#1b6b3a', cls: 'x' });
  /* --- signal 3: cytokines, moving dots (SMIL) --- */
  const y3 = CY + 86;
  for (let i = 0; i < 6; i++) {
    const yy = y3 + (i % 2 ? 9 : -5);
    s += `<circle cx="200" cy="${yy}" r="6" fill="#8b5cf6"><animate attributeName="cx" values="200;640" dur="2.8s" begin="${(i * 0.42).toFixed(2)}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;.9;.9;0" dur="2.8s" begin="${(i * 0.42).toFixed(2)}s" repeatCount="indefinite"/></circle>`;
  }
  s += t(196, y3 - 22, 'cytokines', { size: 11, anchor: 'start', cls: 'dg-muted' });
  s += box(BX, rows[2], BW, 46, '#efe3ff', '#8b5cf6', 12);
  s += t(BX + BW / 2, rows[2] + 20, 'SIGNAL 3 · WHAT KIND?', { weight: 800, size: 12.5, fill: '#5b21b6', cls: 'x' });
  s += t(BX + BW / 2, rows[2] + 37, 'cytokines set the flavour', { size: 11.5, fill: '#5b21b6', cls: 'x' });
  /* --- moving highlight ring (SMIL, so it renders wherever SMIL does) --- */
  s += `<rect x="${BX - 7}" y="${rows[0] - 7}" width="${BW + 14}" height="60" rx="16" fill="none" stroke="#111827" stroke-width="3">
    <animate attributeName="y" values="${rows[0] - 7};${rows[1] - 7};${rows[2] - 7};${rows[0] - 7}" keyTimes="0;.333;.666;1" calcMode="discrete" dur="6s" repeatCount="indefinite"/>
  </rect>`;
  /* --- outcome --- */
  s += box(612, 20, 248, 60, '#d8f5e0', '#2f9e5a', 14);
  s += t(736, 44, 'T CELL ACTIVATED', { weight: 800, size: 14.5, fill: '#1b6b3a', cls: 'x' });
  s += t(736, 64, 'divides · attacks · remembers', { size: 11.5, fill: '#1b6b3a', cls: 'x' });
  s += `<path d="M736,84 L736,${CY - 50}" stroke="#2f9e5a" stroke-width="2" stroke-dasharray="4 4"/>`;
  /* --- the warning --- */
  s += box(20, 356, 420, 44, '#fff6e8', '#d9a13b', 12);
  s += t(230, 375, 'Signal 1 with NO signal 2 = anergy', { weight: 800, size: 13, fill: '#8a5a00', cls: 'x' });
  s += t(230, 392, 'the T cell shuts down for good — a built-in safety catch', { size: 11.5, fill: '#8a5a00', cls: 'x' });
  return svg(880, 412, 'The three signals that activate a T cell', s);
};

/* ---------- 5. Cancer-immunity cycle (animated loop) ---------- */
DIAGRAMS.cancerCycle = function () {
  const { t, box, svg } = IMM;
  const CX = 440, CY = 235, R = 130;
  const steps = [
    ['1', 'Tumour cell dies', 'antigen is released', '#e05252'],
    ['2', 'DC picks it up', 'and carries it off', '#d9a13b'],
    ['3', 'DC primes T cell', 'in the lymph node', '#8b5cf6'],
    ['4', 'T cells travel in', 'and enter the tumour', '#3b74ad'],
    ['5', 'T cell kills', 'the tumour cell', '#2f9e5a']
  ];
  let s = `<circle cx="${CX}" cy="${CY}" r="${R}" fill="none" stroke="#c9d0da" stroke-width="2" stroke-dasharray="4 6"/>`;
  steps.forEach(([n, a, b, col], i) => {
    const ang = (-90 + i * 72) * Math.PI / 180;
    const x = CX + Math.cos(ang) * R, y = CY + Math.sin(ang) * R;
    s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="30" fill="${col}" opacity="0.14"/>`;
    s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="19" fill="${col}"/>`;
    s += t(x, y + 6, n, { weight: 800, size: 18, fill: '#fff', cls: 'x' });
    /* label placement: top = above, right side = to the right, left side = to the left, bottom = below */
    let lx, ly, anchor;
    if (i === 0) { lx = x; ly = y - 46; anchor = 'middle'; }
    else if (i === 1) { lx = x + 40; ly = y - 2; anchor = 'start'; }
    else if (i === 2) { lx = x + 30; ly = y + 44; anchor = 'start'; }
    else if (i === 3) { lx = x - 30; ly = y + 44; anchor = 'end'; }
    else { lx = x - 40; ly = y - 2; anchor = 'end'; }
    s += t(lx, ly, a, { weight: 700, size: 13, anchor });
    s += t(lx, ly + 16, b, { size: 11.5, anchor, cls: 'dg-muted' });
  });
  /* travelling pulse */
  s += `<path id="ccPath" d="M${CX},${CY - R} A${R},${R} 0 1 1 ${CX - 0.01},${CY - R} Z" fill="none" stroke="none"/>`;
  s += `<circle r="9" fill="#111827" opacity="0.85"><animateMotion dur="9s" repeatCount="indefinite"><mpath href="#ccPath"/></animateMotion></circle>`;
  /* centre */
  s += `<circle cx="${CX}" cy="${CY}" r="66" fill="#f6f8fb" stroke="#c9d0da" stroke-width="1.5"/>`;
  s += t(CX, CY - 8, 'Cancer-', { weight: 800, size: 15, fill: '#1d2330', cls: 'x' });
  s += t(CX, CY + 10, 'immunity', { weight: 800, size: 15, fill: '#1d2330', cls: 'x' });
  s += t(CX, CY + 28, 'cycle', { weight: 800, size: 15, fill: '#1d2330', cls: 'x' });
  /* note */
  s += box(20, 20, 290, 56, '#ffe3e3', '#e05252', 12);
  s += t(165, 42, 'Break ANY step → tumour escapes', { weight: 800, size: 13, fill: '#b42318', cls: 'x' });
  s += t(165, 62, 'RA starves steps 2–3: monocytes → TAMs, not DCs', { size: 11.5, fill: '#b42318', cls: 'x' });
  return svg(880, 420, 'The cancer-immunity cycle as a five-step loop', s);
};

/* ---------- 6. The monocyte fork (animated tilt) ---------- */
DIAGRAMS.monocyteFork = function () {
  const { t, box, cell, macro, dend, svg } = IMM;
  let s = '';
  s += cell(110, 150, 34, '#ffe8c2', '#c98a1f');
  s += t(110, 206, 'Monocyte', { size: 14, weight: 700 }) + t(110, 224, 'undecided', { size: 11.5, italic: true, cls: 'dg-muted' });
  s += t(110, 72, 'arrives from blood', { size: 11.5, cls: 'dg-muted' });
  /* two roads */
  s += `<path d="M152,134 C250,100 300,70 380,62" fill="none" stroke="#d64545" stroke-width="3" marker-end="url(#im-ar-r)"/>`;
  s += `<path d="M152,170 C250,208 300,236 380,246" fill="none" stroke="#2f9e5a" stroke-width="3" marker-end="url(#im-ar-g)"/>`;
  /* macrophage road */
  s += macro(440, 62, 30, '#ffe0e0', '#d64545');
  s += box(500, 20, 350, 86, '#ffe3e3', '#e05252');
  s += t(675, 46, 'Macrophage (TAM in a tumour)', { weight: 700, size: 14, fill: '#b42318', cls: 'x' });
  s += t(675, 68, 'quiets T cells · helps the tumour grow', { size: 12, fill: '#b42318', cls: 'x' });
  s += t(675, 90, 'pushed by: retinoic acid, IL-4/IL-13', { size: 11.5, italic: true, fill: '#b42318', cls: 'x' });
  /* DC road */
  s += dend(440, 246, 24, '#d8f5e0', '#2f9e5a');
  s += box(500, 204, 350, 86, '#d8f5e0', '#2f9e5a');
  s += t(675, 230, 'Dendritic cell (moDC)', { weight: 700, size: 14, fill: '#1b6b3a', cls: 'x' });
  s += t(675, 252, 'wakes T cells up · fights the tumour', { size: 12, fill: '#1b6b3a', cls: 'x' });
  s += t(675, 274, 'needs: Irf4 switched ON', { size: 11.5, italic: true, fill: '#1b6b3a', cls: 'x' });
  /* animated travellers */
  s += `<path id="mfA" d="M152,134 C250,100 300,70 372,62" fill="none" stroke="none"/>`;
  s += `<path id="mfB" d="M152,170 C250,208 300,236 372,246" fill="none" stroke="none"/>`;
  for (let i = 0; i < 3; i++) {
    s += `<circle r="7" fill="#d64545" opacity="0.8"><animateMotion dur="3.2s" begin="${i * 1.05}s" repeatCount="indefinite"><mpath href="#mfA"/></animateMotion></circle>`;
    s += `<circle r="7" fill="#2f9e5a" opacity="0.8"><animateMotion dur="3.2s" begin="${0.5 + i * 1.05}s" repeatCount="indefinite"><mpath href="#mfB"/></animateMotion></circle>`;
  }
  s += box(120, 288, 420, 40, '#fff6e8', '#d9a13b', 20);
  s += t(330, 313, 'One cell, two destinies — the tumour rigs the choice', { weight: 700, size: 13.5, fill: '#8a5a00', cls: 'x' });
  return svg(880, 340, 'A monocyte choosing between becoming a macrophage or a dendritic cell', s);
};
