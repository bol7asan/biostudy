'use strict';
/* Immunotherapy diagrams. Load after js/diagram-immuno.js (uses IMM helpers). */

/* ---------- 1. Match the tool to the broken step ---------- */
DIAGRAMS.toolbox = function () {
  const { t, box, svg } = IMM;
  const cols = [
    ['1', 'Antigen released', '#e05252', '#ffe3e3', '#b42318',
      [['Radiation', 'kills cells, spills antigen'], ['Oncolytic virus', 'T-VEC in melanoma']]],
    ['2', 'DC picks up', '#d9a13b', '#fff1d6', '#8a5a00',
      [['DC vaccines', 'load DCs outside the body'], ['GM-CSF', 'growth juice for DCs']]],
    ['3', 'DC primes T cell', '#8b5cf6', '#efe3ff', '#5b21b6',
      [['Anti-CTLA-4', 'ipilimumab: first brake'], ['Neoantigen vaccine', 'personalised peptides']]],
    ['4', 'T cells enter', '#3b74ad', '#dbeafe', '#1d4f82',
      [['TIL therapy', 'grow T cells from tumour'], ['CAR-T / TCR-T', 'engineer new T cells']]],
    ['5', 'T cell kills', '#2f9e5a', '#dcf5e6', '#17603a',
      [['Anti-PD-1 / PD-L1', 'pembrolizumab, nivolumab'], ['T-cell engagers', 'tie T cell to tumour']]]
  ];
  let s = '';
  s += `<line x1="100" y1="52" x2="788" y2="52" stroke="#c9d0da" stroke-width="3" stroke-dasharray="5 6"/>`;
  cols.forEach(([n, name, col, bg, fg, tools], i) => {
    const cx = 100 + i * 172, x = cx - 80;
    s += `<circle cx="${cx}" cy="52" r="22" fill="${col}"/>`;
    s += t(cx, 59, n, { weight: 800, size: 19, fill: '#fff', cls: 'x' });
    s += t(cx, 98, name, { weight: 700, size: 13 });
    tools.forEach(([a, b], j) => {
      const y = 120 + j * 78;
      s += box(x, y, 160, 66, bg, col, 12);
      s += t(cx, y + 28, a, { weight: 800, size: 13, fill: fg, cls: 'x' });
      s += t(cx, y + 48, b, { size: 10.5, fill: fg, cls: 'x' });
    });
  });
  /* adaptive-transfer bracket under steps 4 */
  s += t(444, 296, 'Cell therapy brings ready-made T cells, so it skips steps 1 to 3', { size: 12, italic: true, cls: 'dg-muted' });
  s += `<circle r="7" fill="#111827" opacity="0.85"><animateMotion dur="8s" repeatCount="indefinite" path="M100,52 L788,52"/></circle>`;
  s += box(180, 322, 520, 50, '#f6f8fb', '#c9d0da', 25);
  s += t(440, 353, 'Do not ask "which drug?". Ask "which step is broken?"', { weight: 800, size: 15, fill: '#1d2330', cls: 'x' });
  return svg(880, 392, 'Immunotherapy tools matched to the five steps of the cancer-immunity cycle', s);
};

/* ---------- 2. Two brakes (animated) ---------- */
DIAGRAMS.checkpoints = function () {
  const { t, box, cell, svg } = IMM;
  const D = '6s';
  const op = (vals) => `<animate attributeName="opacity" values="${vals}" keyTimes="0;0.3;0.45;0.9;1" dur="${D}" repeatCount="indefinite"/>`;
  function panel(x0, title, when, lName, lCol, rName, rCol, goTxt, stopTxt, ab, note, killDots) {
    let s = box(x0, 10, 425, 380, '#f6f8fb', '#c9d0da', 14);
    s += t(x0 + 212, 42, title, { weight: 800, size: 16, fill: '#1d2330', cls: 'x' });
    s += t(x0 + 212, 62, when, { size: 12, italic: true, fill: '#5b6577', cls: 'x' });
    const lx = x0 + 70, rx = x0 + 355, cy = 190;
    s += cell(lx, cy, 42, lCol[0], lCol[1]) + t(lx, cy + 66, lName, { weight: 700, size: 12.5, fill: '#1d2330', cls: 'x' });
    s += cell(rx, cy, 42, rCol[0], rCol[1]) + t(rx, cy + 66, rName, { weight: 700, size: 12.5, fill: '#1d2330', cls: 'x' });
    const a = x0 + 120, b = x0 + 305, mid = x0 + 212;
    /* GO line */
    s += `<line x1="${a}" y1="${cy - 28}" x2="${b}" y2="${cy - 28}" stroke="#2f9e5a" stroke-width="4"/>`;
    s += t(mid, cy - 38, goTxt, { size: 11.5, weight: 700, fill: '#17603a', cls: 'x' });
    /* STOP line (fades when the antibody lands) */
    s += `<g><line x1="${a}" y1="${cy + 28}" x2="${b}" y2="${cy + 28}" stroke="#d64545" stroke-width="4"/>` +
      t(mid, cy + 18, stopTxt, { size: 11.5, weight: 700, fill: '#b42318', cls: 'x' }) + op('1;1;0.12;0.12;1') + `</g>`;
    /* antibody pill */
    s += `<g opacity="0">${box(mid - 52, cy + 44, 104, 26, '#ffffff', '#111827', 13)}` +
      t(mid, cy + 62, ab, { size: 12, weight: 800, fill: '#111827', cls: 'x' }) + op('0;0;1;1;0') + `</g>`;
    /* killing dots */
    if (killDots) {
      for (let i = 0; i < 3; i++) {
        s += `<circle r="5" fill="#2f9e5a" opacity="0"><animateMotion dur="1.5s" begin="${i * 0.5}s" repeatCount="indefinite" path="M${a},${cy} L${b},${cy}"/>` +
          `<animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;0.43;0.45;0.88;0.9;1" dur="${D}" repeatCount="indefinite"/></circle>`;
      }
    }
    /* status */
    s += `<g>${t(mid, 305, 'BRAKE ON', { weight: 800, size: 18, fill: '#b42318', cls: 'x' })}${op('1;1;0;0;1')}</g>`;
    s += `<g opacity="0">${t(mid, 305, 'BRAKE OFF: T cell is free', { weight: 800, size: 16, fill: '#17603a', cls: 'x' })}${op('0;0;1;1;0')}</g>`;
    s += t(mid, 352, note, { size: 11.5, fill: '#5b6577', cls: 'x' });
    return s;
  }
  let s = panel(10, 'Brake 1 · CTLA-4', 'at the start, in the lymph node',
    'Dendritic cell', ['#fff1d6', '#d9a13b'], 'T cell', ['#dbeafe', '#3b74ad'],
    'CD80/86 → CD28 = GO', 'CD80/86 → CTLA-4 = STOP', 'anti-CTLA-4',
    'Stops T cells from starting.', false);
  s += panel(445, 'Brake 2 · PD-1', 'late, inside the tumour',
    'T cell', ['#dbeafe', '#3b74ad'], 'Tumour cell', ['#ffe3e3', '#d64545'],
    'antigen + TCR = GO', 'PD-L1 → PD-1 = STOP', 'anti-PD-1',
    'Stops T cells that already started.', true);
  return svg(880, 400, 'Two checkpoint brakes, CTLA-4 early and PD-1 late, and antibodies that block them', s);
};

/* ---------- 3. Hot, excluded, cold ---------- */
DIAGRAMS.hotCold = function () {
  const { t, box, svg } = IMM;
  const panels = [
    ['HOT', 'T cells inside', ['Brakes are the problem.', 'Anti-PD-1 often works.'], '#2f9e5a', 'hot'],
    ['EXCLUDED', 'T cells stuck at the wall', ['Cells are there but cannot enter.', 'Needs help getting in.'], '#d9a13b', 'wall'],
    ['COLD', 'almost no T cells', ['No engine to release.', 'Anti-PD-1 alone rarely works.'], '#3b74ad', 'cold']
  ];
  let s = '';
  panels.forEach(([name, sub, lines, col, kind], i) => {
    const x0 = 20 + i * 285, cx = x0 + 125, cy = 160;
    s += box(x0, 10, 250, 350, '#f6f8fb', '#c9d0da', 14);
    s += t(cx, 40, name, { weight: 800, size: 18, fill: '#1d2330', cls: 'x' });
    s += t(cx, 60, sub, { size: 12, italic: true, fill: '#5b6577', cls: 'x' });
    s += `<circle cx="${cx}" cy="${cy}" r="62" fill="#f3d9d9" stroke="#d64545" stroke-width="2.5"/>`;
    s += `<circle cx="${cx - 12}" cy="${cy - 10}" r="9" fill="#d64545" opacity="0.35"/><circle cx="${cx + 18}" cy="${cy + 14}" r="8" fill="#d64545" opacity="0.35"/><circle cx="${cx + 10}" cy="${cy - 26}" r="7" fill="#d64545" opacity="0.35"/>`;
    if (kind === 'wall') s += `<circle cx="${cx}" cy="${cy}" r="74" fill="none" stroke="#7c8799" stroke-width="5" stroke-dasharray="3 4"/>`;
    /* static T cells */
    const dot = (x, y) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6" fill="#3b74ad" stroke="#1d4f82" stroke-width="1.5"/>`;
    if (kind === 'hot') [[-30, -30], [28, -34], [-40, 12], [40, 6], [-10, 38], [20, 40]].forEach(([dx, dy]) => s += dot(cx + dx, cy + dy));
    if (kind === 'wall') for (let k = 0; k < 9; k++) { const a = k / 9 * Math.PI * 2 + 0.2; s += dot(cx + Math.cos(a) * 84, cy + Math.sin(a) * 84); }
    if (kind === 'cold') s += dot(cx + 85, cy - 70);
    /* moving T cells */
    if (kind !== 'cold') {
      const ends = kind === 'hot' ? 8 : 84;
      [0, 1, 2].forEach(k => {
        const ang = (k * 120 + 60) * Math.PI / 180;
        const sx = cx + Math.cos(ang) * 105, sy = cy + Math.sin(ang) * 105, ex = cx + Math.cos(ang) * ends, ey = cy + Math.sin(ang) * ends;
        s += `<circle r="6" fill="#3b74ad" stroke="#1d4f82" stroke-width="1.5"><animateMotion dur="4s" begin="${k * 0.8}s" repeatCount="indefinite" keyPoints="0;1;1" keyTimes="0;0.6;1" calcMode="linear" path="M${sx.toFixed(1)},${sy.toFixed(1)} L${ex.toFixed(1)},${ey.toFixed(1)}"/></circle>`;
      });
    }
    lines.forEach((l, j) => s += t(cx, 284 + j * 18, l, { size: 12.5, weight: j ? 700 : 400, fill: '#1d2330', cls: 'x' }));
    if (kind === 'cold') s += box(cx - 92, 322, 184, 30, '#ffe8c2', '#c98a1f', 15) + t(cx, 342, 'most prostate cancers live here', { size: 11.5, weight: 800, fill: '#8a5a00', cls: 'x' });
  });
  return svg(880, 376, 'Hot, excluded and cold tumours by where the T cells are', s);
};
