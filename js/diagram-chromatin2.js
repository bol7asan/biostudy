'use strict';
/* Chromatin Architecture, Branch 2: models. Load after js/diagram-immuno.js (uses IMM helpers). */

/* ---------- 1. Map of models by scale ---------- */
DIAGRAMS.modelMap = function () {
  const { t, box, svg } = IMM;
  const cols = [
    ['FIBRE', 'nanometres', '#8b5cf6', '#efe3ff', '#5b21b6', ['Solenoid (one-start)', 'Zig-zag (two-start)', 'Polymer melt / clutches']],
    ['LOOPS & TADs', 'kilobases', '#d9a13b', '#fff1d6', '#8a5a00', ['Loop extrusion', 'Transcription-driven loops']],
    ['COMPARTMENTS', 'megabases', '#2f9e5a', '#dcf5e6', '#17603a', ['Liquid phase separation', 'Bridging (polymer phase sep.)', 'Block copolymer', 'Strings & binders (SBS)']],
    ['CHROMOSOME & NUCLEUS', 'whole chromosomes', '#3b74ad', '#dbeafe', '#1d4f82', ['Fractal globule', 'Territories + channels', 'Scaffold / radial loop']]
  ];
  let s = '';
  cols.forEach(([h, sub, col, bg, fg, models], i) => {
    const x0 = 10 + i * 217, cx = x0 + 104;
    s += box(x0, 10, 208, 250, bg, col, 14);
    s += t(cx, 38, h, { weight: 800, size: 13.5, fill: fg, cls: 'x' });
    s += t(cx, 56, sub, { size: 11.5, italic: true, fill: fg, cls: 'x' });
    models.forEach((m, j) => {
      s += box(x0 + 12, 72 + j * 44, 184, 34, '#ffffff', col, 17);
      s += t(cx, 94 + j * 44, m, { size: 12, weight: 700, fill: '#1d2330', cls: 'x' });
    });
  });
  /* the two forces */
  s += box(227, 278, 208, 44, '#fff1d6', '#c98a1f', 22) + t(331, 298, 'ACTIVE: pull loops', { size: 13, weight: 800, fill: '#8a5a00', cls: 'x' }) + t(331, 314, 'cohesin + CTCF, uses ATP', { size: 11, fill: '#8a5a00', cls: 'x' });
  s += box(444, 278, 425, 44, '#dcf5e6', '#2f9e5a', 22) + t(656, 298, 'PASSIVE: sort like with like', { size: 13, weight: 800, fill: '#17603a', cls: 'x' }) + t(656, 314, 'chromatin state, sticky proteins, no motor needed', { size: 11, fill: '#17603a', cls: 'x' });
  s += t(118, 304, 'The two forces →', { size: 13, weight: 800 });
  s += `<circle r="6" fill="#111827" opacity="0.8"><animateMotion dur="8s" repeatCount="indefinite" path="M60,268 L820,268"/></circle>`;
  return svg(880, 336, 'Models of chromatin architecture arranged by scale, and the two forces of the current consensus', s);
};

/* ---------- 2. Fibre models ---------- */
DIAGRAMS.fiberModels = function () {
  const { t, box, svg } = IMM;
  const nuc = (x, y, op) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="10" fill="#efe3ff" stroke="#8b5cf6" stroke-width="2" opacity="${op}"/>`;
  const chain = pts => `<path d="M${pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' L')}" stroke="#3b74ad" stroke-width="2" fill="none"/>`;
  let s = '';
  const heads = [['Solenoid', 'one-start helix, ~30 nm', 'test tube'], ['Zig-zag', 'two-start ribbon, ~30 nm', 'test tube'], ['Polymer melt', 'irregular 5–24 nm chain', 'living cells']];
  heads.forEach(([a, b, c], i) => {
    const x0 = 10 + i * 290, cx = x0 + 140;
    s += box(x0, 10, 280, 330, '#f6f8fb', '#c9d0da', 14);
    s += t(cx, 38, a, { weight: 800, size: 16, fill: '#1d2330', cls: 'x' });
    s += t(cx, 58, b, { size: 12, italic: true, fill: '#5b6577', cls: 'x' });
    const live = c === 'living cells';
    s += box(cx - 60, 296, 120, 28, live ? '#dcf5e6' : '#ffe8c2', live ? '#2f9e5a' : '#c98a1f', 14);
    s += t(cx, 315, live ? 'seen in living cells' : 'mostly in a test tube', { size: 11.5, weight: 800, fill: live ? '#17603a' : '#8a5a00', cls: 'x' });
  });
  /* solenoid: consecutive nucleosomes wind around one helix */
  let cx = 150, pts = [];
  for (let k = 0; k < 18; k++) { const a = k * 1.05; pts.push([cx + Math.cos(a) * 34, 85 + k * 11 + Math.sin(a) * 6, Math.sin(a)]); }
  s += chain(pts) + pts.map(p => nuc(p[0], p[1], p[2] > 0 ? 1 : 0.5)).join('');
  /* zig-zag: consecutive nucleosomes alternate between two stacks */
  cx = 440; pts = [];
  for (let k = 0; k < 16; k++) pts.push([cx + (k % 2 ? 30 : -30) + Math.sin(k * 0.6) * 4, 88 + k * 12.5, 0]);
  s += chain(pts) + pts.map(p => nuc(p[0], p[1], 1)).join('');
  /* polymer melt: irregular clutches that jiggle */
  cx = 730;
  const clutches = [[690, 100], [760, 120], [710, 170], [780, 200], [700, 240], [755, 262]];
  let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  let path = [];
  clutches.forEach(([qx, qy], ci) => {
    let g = '';
    const n = 3 + (ci % 3);
    for (let k = 0; k < n; k++) { const px = qx + (rnd() - 0.5) * 34, py = qy + (rnd() - 0.5) * 26; path.push([px, py]); g += nuc(px, py, 1); }
    s += `<g>${g}<animateTransform attributeName="transform" type="translate" values="0,0;${(rnd() * 6 - 3).toFixed(1)},${(rnd() * 6 - 3).toFixed(1)};0,0" dur="${(1.6 + ci * 0.3).toFixed(1)}s" repeatCount="indefinite"/></g>`;
  });
  s = s.replace(`<g>`, chain(path) + '<g>');
  return svg(880, 350, 'Solenoid and zig-zag 30 nm fibre models compared with the irregular polymer melt seen in cells', s);
};

/* ---------- 3. Compartment models ---------- */
DIAGRAMS.compartModels = function () {
  const { t, box, svg } = IMM;
  let s = '';
  const heads = [['Liquid phase separation', 'sticky disordered proteins + RNA form a droplet'], ['Bridging (PPPS / SBS)', 'binders cross-link distant bits of chromatin'], ['Block copolymer', 'like marks attract like']];
  heads.forEach(([a, b], i) => {
    const x0 = 10 + i * 290, cx = x0 + 140;
    s += box(x0, 10, 280, 330, '#f6f8fb', '#c9d0da', 14);
    s += t(cx, 38, a, { weight: 800, size: 15, fill: '#1d2330', cls: 'x' });
    s += t(cx, 58, b, { size: 11.5, italic: true, fill: '#5b6577', cls: 'x' });
  });
  /* LLPS droplet */
  let cx = 150, cy = 175;
  s += `<path d="M20,${cy + 10} C70,${cy - 30} 100,${cy + 40} 150,${cy} S240,${cy - 30} 280,${cy + 20}" stroke="#3b74ad" stroke-width="2.5" fill="none"/>`;
  s += `<circle cx="${cx}" cy="${cy}" r="64" fill="#2f9e5a" opacity="0.14" stroke="#2f9e5a" stroke-width="2" stroke-dasharray="5 4"/>`;
  let seed = 3; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  for (let k = 0; k < 14; k++) {
    const a = rnd() * 6.28, r = rnd() * 48, x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
    const dx = (rnd() * 16 - 8).toFixed(1), dy = (rnd() * 16 - 8).toFixed(1);
    s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.5" fill="${k % 3 ? '#2f9e5a' : '#d9a13b'}"><animateTransform attributeName="transform" type="translate" values="0,0;${dx},${dy};0,0" dur="${(2 + rnd() * 2).toFixed(1)}s" repeatCount="indefinite"/></circle>`;
  }
  s += t(cx, 268, 'e.g. HP1α (silent), BRD4 / Mediator', { size: 12, weight: 700, fill: '#17603a', cls: 'x' });
  s += t(cx, 284, '(active super-enhancers)', { size: 12, weight: 700, fill: '#17603a', cls: 'x' });
  /* bridging */
  cx = 440;
  const bp = [[350, 120], [400, 95], [460, 115], [520, 100], [530, 160], [470, 180], [410, 160], [360, 200], [400, 240], [470, 230], [525, 250]];
  s += `<path d="M${bp.map(p => p.join(',')).join(' L')}" stroke="#3b74ad" stroke-width="2.5" fill="none" stroke-linejoin="round"/>`;
  [[1, 6], [2, 5], [6, 9], [3, 4], [7, 8]].forEach(([a, b]) => {
    const [x1, y1] = bp[a], [x2, y2] = bp[b], mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#8b5cf6" stroke-width="1.6" stroke-dasharray="3 3"/><circle cx="${mx}" cy="${my}" r="7" fill="#8b5cf6"/>`;
  });
  [[330, 270], [550, 70]].forEach(([x, y], k) => s += `<circle cx="${x}" cy="${y}" r="7" fill="#8b5cf6" opacity="0.7"><animateTransform attributeName="transform" type="translate" values="0,0;${k ? -10 : 10},${k ? 8 : -8};0,0" dur="3s" repeatCount="indefinite"/></circle>`);
  s += t(cx, 284, 'binders: Polycomb, HP1, TFs', { size: 12, weight: 700, fill: '#5b21b6', cls: 'x' });
  /* block copolymer */
  cx = 730;
  const seq = 'AAABBBBAAABBBAA';
  s += `<line x1="611" y1="95" x2="849" y2="95" stroke="#3b74ad" stroke-width="1.5"/>`;
  seq.split('').forEach((c, k) => {
    const x = 618 + k * 16;
    s += `<circle cx="${x}" cy="95" r="7" fill="${c === 'A' ? '#2f9e5a' : '#7c8799'}"/>`;
  });
  s += t(cx, 125, 'one chromosome: A and B blocks', { size: 11, cls: 'dg-muted' });
  s += IMM.arrow(cx, 132, cx, 158);
  [[670, 'A', '#2f9e5a', 'A with A'], [790, 'B', '#7c8799', 'B with B']].forEach(([x, , col, lab]) => {
    s += `<circle cx="${x}" cy="210" r="42" fill="${col}" opacity="0.12" stroke="${col}" stroke-width="1.6"/>`;
    for (let k = 0; k < 9; k++) { const a = k * 0.7, r = 10 + (k % 3) * 9; s += `<circle cx="${(x + Math.cos(a) * r).toFixed(1)}" cy="${(210 + Math.sin(a) * r).toFixed(1)}" r="6" fill="${col}"/>`; }
    s += t(x, 268, lab, { size: 12, weight: 800, fill: col === '#2f9e5a' ? '#17603a' : '#3c4454', cls: 'x' });
  });
  s += t(cx, 288, 'gives the A/B checkerboard', { size: 11.5, cls: 'dg-muted' });
  return svg(880, 350, 'Three compartment models: liquid droplets, protein bridges and block copolymer self-attraction', s);
};

/* ---------- 4. Fractal vs equilibrium globule + P(s) ---------- */
DIAGRAMS.globules = function () {
  const { t, box, svg } = IMM;
  const hue = (k, n) => `hsl(${Math.round(240 - 240 * k / n)},70%,50%)`;
  const draw = pts => pts.slice(1).map((p, k) => `<line x1="${pts[k][0].toFixed(1)}" y1="${pts[k][1].toFixed(1)}" x2="${p[0].toFixed(1)}" y2="${p[1].toFixed(1)}" stroke="${hue(k, pts.length)}" stroke-width="3" stroke-linecap="round"/>`).join('');
  let s = '';
  [['Fractal (crumpled) globule', 'no knots: neighbours stay together'], ['Equilibrium globule', 'tangled like cooked spaghetti'], ['The Hi-C test: P(s)', 'how contact drops with distance']].forEach(([a, b], i) => {
    const x0 = 10 + i * 290;
    s += box(x0, 10, 280, 340, '#f6f8fb', '#c9d0da', 14);
    s += t(x0 + 140, 38, a, { weight: 800, size: 15, fill: '#1d2330', cls: 'x' });
    s += t(x0 + 140, 58, b, { size: 11.5, italic: true, fill: '#5b6577', cls: 'x' });
  });
  /* Hilbert curve, order 3 */
  const d2xy = (n, d) => { let x = 0, y = 0, tt = d; for (let sN = 1; sN < n; sN *= 2) { const rx = 1 & (tt / 2), ry = 1 & (tt ^ rx); if (ry === 0) { if (rx === 1) { x = sN - 1 - x; y = sN - 1 - y; } [x, y] = [y, x]; } x += sN * rx; y += sN * ry; tt = Math.floor(tt / 4); } return [x, y]; };
  const H = []; for (let d = 0; d < 64; d++) { const [x, y] = d2xy(8, d); H.push([45 + x * 27, 90 + y * 27]); }
  s += draw(H);
  s += t(150, 330, 'colour = position along the DNA', { size: 11.5, cls: 'dg-muted' });
  /* tangled random walk */
  let seed = 11; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  const R = []; for (let k = 0; k < 64; k++) R.push([340 + rnd() * 200, 90 + rnd() * 200]);
  s += draw(R);
  s += t(440, 330, 'colours mixed everywhere', { size: 11.5, cls: 'dg-muted' });
  /* P(s) plot */
  const X0 = 640, Y0 = 290, W = 200, Hh = 200;
  s += `<line x1="${X0}" y1="${Y0}" x2="${X0 + W}" y2="${Y0}" stroke="#7c8799" stroke-width="1.6"/><line x1="${X0}" y1="${Y0}" x2="${X0}" y2="${Y0 - Hh}" stroke="#7c8799" stroke-width="1.6"/>`;
  s += t(X0 + W / 2, Y0 + 20, 'genomic distance s (log)', { size: 11, cls: 'dg-muted' });
  s += `<text x="${X0 - 12}" y="${Y0 - Hh / 2}" font-size="11" class="dg-muted" text-anchor="middle" transform="rotate(-90 ${X0 - 12} ${Y0 - Hh / 2})">contact P(s) (log)</text>`;
  s += `<line x1="${X0 + 10}" y1="${Y0 - 185}" x2="${X0 + 190}" y2="${Y0 - 5}" stroke="#2f9e5a" stroke-width="3"/>`;
  s += `<line x1="${X0 + 10}" y1="${Y0 - 185}" x2="${X0 + 135}" y2="${Y0 - 5}" stroke="#d64545" stroke-width="3" stroke-dasharray="6 4"/>`;
  s += t(X0 + 150, Y0 - 120, 'slope −1', { size: 12, weight: 800, fill: '#17603a', cls: 'x', anchor: 'start' });
  s += t(X0 + 150, Y0 - 104, 'fractal; fits Hi-C', { size: 11, fill: '#17603a', cls: 'x', anchor: 'start' });
  s += t(X0 + 60, Y0 - 40, 'slope −1.5', { size: 12, weight: 800, fill: '#b42318', cls: 'x', anchor: 'end' });
  s += t(X0 + 60, Y0 - 24, 'equilibrium', { size: 11, fill: '#b42318', cls: 'x', anchor: 'end' });
  s += `<circle r="6" fill="#2f9e5a"><animateMotion dur="4s" repeatCount="indefinite" path="M${X0 + 10},${Y0 - 185} L${X0 + 190},${Y0 - 5}"/></circle>`;
  return svg(880, 360, 'Fractal globule versus equilibrium globule, and how Hi-C contact probability falls with distance for each', s);
};

/* ---------- 5. The nucleus and the mitotic scaffold ---------- */
DIAGRAMS.nucleusModels = function () {
  const { t, box, svg } = IMM;
  let s = '';
  s += box(10, 10, 540, 370, '#f6f8fb', '#c9d0da', 14) + t(280, 38, 'Interphase nucleus', { weight: 800, size: 15, fill: '#1d2330', cls: 'x' });
  s += box(560, 10, 310, 370, '#f6f8fb', '#c9d0da', 14) + t(715, 38, 'Mitotic chromosome', { weight: 800, size: 15, fill: '#1d2330', cls: 'x' });
  const cx = 280, cy = 210;
  s += `<circle cx="${cx}" cy="${cy}" r="150" fill="#ffffff" stroke="#5b6577" stroke-width="6"/>`;
  const terr = [[-62, -60, 62, 48, '#3b74ad', -0.4], [62, -55, 58, 50, '#d9a13b', 0.5], [-58, 60, 58, 52, '#2f9e5a', 0.3], [65, 62, 56, 50, '#8b5cf6', -0.3]];
  terr.forEach(([dx, dy, rx, ry, col, rot]) => s += `<ellipse cx="${cx + dx}" cy="${cy + dy}" rx="${rx}" ry="${ry}" fill="${col}" opacity="0.35" transform="rotate(${rot * 40} ${cx + dx} ${cy + dy})"/>`);
  /* LADs: dark segments touching the lamina */
  [[200, 237], [300, 330], [20, 50], [120, 150]].forEach(([a, b]) => {
    const r = 141, p = (d) => [cx + Math.cos(d * Math.PI / 180) * r, cy + Math.sin(d * Math.PI / 180) * r];
    const [x1, y1] = p(a), [x2, y2] = p(b);
    s += `<path d="M${x1.toFixed(1)},${y1.toFixed(1)} A${r},${r} 0 0 1 ${x2.toFixed(1)},${y2.toFixed(1)}" stroke="#3c4454" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  });
  /* speckles in the channels */
  [[cx, cy], [cx - 4, cy - 70], [cx + 6, cy + 74], [cx - 80, cy + 4], [cx + 82, cy - 2]].forEach(([x, y]) =>
    s += `<circle cx="${x}" cy="${y}" r="7" fill="#e05252"><animate attributeName="r" values="6;9;6" dur="2.4s" repeatCount="indefinite"/></circle>`);
  /* labels */
  s += t(cx - 62, cy - 60, 'Chr 1', { size: 12, weight: 800, fill: '#1d4f82', cls: 'x' }) + t(cx + 62, cy - 55, 'Chr 2', { size: 12, weight: 800, fill: '#8a5a00', cls: 'x' });
  s += t(cx - 58, cy + 64, 'Chr 3', { size: 12, weight: 800, fill: '#17603a', cls: 'x' }) + t(cx + 65, cy + 66, 'Chr 4', { size: 12, weight: 800, fill: '#5b21b6', cls: 'x' });
  s += `<circle cx="40" cy="${cy + 120}" r="6" fill="#e05252"/>` + t(52, cy + 124, 'speckles in channels', { size: 11.5, anchor: 'start', cls: 'dg-muted' });
  s += `<line x1="400" y1="${cy + 128}" x2="424" y2="${cy + 128}" stroke="#3c4454" stroke-width="6"/>` + t(430, cy + 124, 'LADs on', { size: 11.5, anchor: 'start', cls: 'dg-muted' }) + t(430, cy + 138, 'the lamina', { size: 11.5, anchor: 'start', cls: 'dg-muted' });
  /* mitotic scaffold with radial loops */
  const mx = 715;
  s += `<path d="M${mx},70 C${mx + 18},110 ${mx - 18},150 ${mx},190 S${mx + 18},270 ${mx},330" stroke="#d64545" stroke-width="5" fill="none"/>`;
  for (let k = 0; k < 13; k++) {
    const y = 80 + k * 20, side = k % 2 ? 1 : -1, len = 70 + (k % 3) * 10;
    s += `<path d="M${mx},${y} C${mx + side * len},${y - 18} ${mx + side * len},${y + 18} ${mx},${y + 6}" stroke="#3b74ad" stroke-width="2" fill="none"><animate attributeName="stroke-opacity" values="0.5;1;0.5" dur="${2 + (k % 4) * 0.4}s" repeatCount="indefinite"/></path>`;
  }
  s += t(mx, 352, 'loops radiate from a condensin', { size: 11.5, weight: 700, fill: '#b42318', cls: 'x' });
  s += t(mx, 368, '+ topo II "spiral staircase" axis', { size: 11.5, weight: 700, fill: '#b42318', cls: 'x' });
  return svg(880, 390, 'Chromosome territories, interchromatin channels with speckles and lamina-associated domains, and a mitotic chromosome of loops around a scaffold', s);
};

/* ---------- 6. Two forces: what removing cohesin shows ---------- */
DIAGRAMS.dualForces = function () {
  const { t, svg } = IMM;
  const N = 40, C = 6.5;
  const map = (X0, Y0, loops, compStrength) => {
    const tads = [[0, 9], [10, 19], [20, 29], [30, 39]];
    const comp = i => (Math.floor(i / 5) % 2 ? 'B' : 'A');
    const tadOf = i => tads.findIndex(([a, b]) => i >= a && i <= b);
    let s = '';
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
      let v = Math.exp(-Math.abs(i - j) / 5) * 0.75;
      if (loops && tadOf(i) === tadOf(j)) v += 0.25;
      if (comp(i) === comp(j)) v += compStrength;
      if (loops) tads.forEach(([a, b]) => { const inA = (r, c) => r - a >= 0 && r - a <= 1 && b - c >= 0 && b - c <= 1; if (inA(i, j) || inA(j, i)) v += 0.7; });
      v = Math.min(1, v);
      s += `<rect x="${(X0 + j * C).toFixed(1)}" y="${(Y0 + i * C).toFixed(1)}" width="${C + 0.3}" height="${C + 0.3}" fill="#d64545" opacity="${(0.05 + v * 0.95).toFixed(2)}"/>`;
    }
    return s + `<rect x="${X0}" y="${Y0}" width="${N * C}" height="${N * C}" fill="none" stroke="#7c8799" stroke-width="1.5"/>`;
  };
  let s = '';
  s += t(200, 30, 'Normal cell', { weight: 800, size: 15 });
  s += map(70, 45, true, 0.1);
  s += t(200, 330, 'TAD squares + loop dots', { size: 12.5, weight: 700, fill: '#8a5a00', cls: 'x' });
  s += t(200, 348, 'faint checkerboard', { size: 12.5, cls: 'dg-muted' });
  s += t(680, 30, 'Cohesin removed', { weight: 800, size: 15 });
  s += map(550, 45, false, 0.24);
  s += t(680, 330, 'squares and dots gone', { size: 12.5, weight: 700, fill: '#b42318', cls: 'x' });
  s += t(680, 348, 'checkerboard stays, even sharper', { size: 12.5, weight: 700, fill: '#17603a', cls: 'x' });
  s += IMM.arrow(355, 175, 525, 175, { w: 3 });
  s += t(440, 160, 'degrade cohesin', { size: 12.5, weight: 800 });
  s += `<circle r="6" fill="#111827" opacity="0.8"><animateMotion dur="3s" repeatCount="indefinite" path="M355,190 L520,190"/></circle>`;
  s += t(440, 225, 'Loops need the motor.', { size: 12, weight: 700, fill: '#8a5a00', cls: 'x' });
  s += t(440, 243, 'Compartments do not.', { size: 12, weight: 700, fill: '#17603a', cls: 'x' });
  return svg(880, 362, 'Simulated Hi-C before and after cohesin removal: TADs and loops vanish while compartments remain and sharpen', s);
};
