'use strict';
/* Chromatin architecture diagrams. Load after js/diagram-immuno.js (uses IMM helpers). */

/* ---------- 1. The packing ladder ---------- */
DIAGRAMS.chromLadder = function () {
  const { t, svg } = IMM;
  const steps = [
    ['DNA', 'the thread', '2 nm', '#3b74ad'],
    ['Nucleosomes', 'spools', '11 nm', '#8b5cf6'],
    ['Loops', 'lassos', '~10s–100s kb', '#d9a13b'],
    ['TADs', 'rooms', '~0.2–1 Mb', '#2f9e5a'],
    ['A / B compartments', 'neighbourhoods', 'many Mb', '#e05252'],
    ['Territories', 'countries', 'whole chromosome', '#0ea5b7']
  ];
  let s = '';
  const W = 145, cy = 110;
  steps.forEach(([name, ana, size, col], i) => {
    const cx = 75 + i * W;
    s += `<circle cx="${cx}" cy="${cy}" r="54" fill="${col}" opacity="0.1"/>`;
    if (i === 0) {
      let a = '', b = '';
      for (let k = 0; k <= 40; k++) { const x = cx - 45 + k * 2.25, y1 = cy + Math.sin(k / 3) * 12, y2 = cy - Math.sin(k / 3) * 12; a += `${k ? 'L' : 'M'}${x.toFixed(1)},${y1.toFixed(1)}`; b += `${k ? 'L' : 'M'}${x.toFixed(1)},${y2.toFixed(1)}`; }
      s += `<path d="${a}" stroke="${col}" stroke-width="2.5" fill="none"/><path d="${b}" stroke="${col}" stroke-width="2.5" fill="none" opacity="0.55"/>`;
    } else if (i === 1) {
      s += `<line x1="${cx - 48}" y1="${cy}" x2="${cx + 48}" y2="${cy}" stroke="#3b74ad" stroke-width="2"/>`;
      [-33, 0, 33].forEach(d => s += `<circle cx="${cx + d}" cy="${cy}" r="12" fill="#efe3ff" stroke="${col}" stroke-width="2.2"/>`);
    } else if (i === 2) {
      s += `<path d="M${cx - 48},${cy + 28} L${cx - 8},${cy + 28} C${cx - 50},${cy - 50} ${cx + 50},${cy - 50} ${cx + 8},${cy + 28} L${cx + 48},${cy + 28}" stroke="${col}" stroke-width="3" fill="none"/>`;
      s += `<ellipse cx="${cx}" cy="${cy + 28}" rx="13" ry="8" fill="none" stroke="#5b6577" stroke-width="3"/>`;
    } else if (i === 3) {
      s += `<polygon points="${cx - 48},${cy + 30} ${cx - 16},${cy - 2} ${cx + 16},${cy + 30}" fill="${col}" opacity="0.55"/>`;
      s += `<polygon points="${cx + 2},${cy + 30} ${cx + 25},${cy + 7} ${cx + 48},${cy + 30}" fill="${col}" opacity="0.35"/>`;
      s += `<polygon points="${cx - 26},${cy + 30} ${cx - 8},${cy - 30} ${cx + 10},${cy + 30}" fill="none"/>`;
    } else if (i === 4) {
      for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++)
        s += `<rect x="${cx - 36 + c * 18}" y="${cy - 36 + r * 18}" width="17" height="17" fill="${(r + c) % 2 ? '#f3c4c4' : col}" opacity="${(r + c) % 2 ? 0.8 : 0.75}"/>`;
      s += t(cx - 27, cy - 22, 'A', { size: 10, weight: 800, fill: '#fff', cls: 'x' }) + t(cx - 9, cy - 22, 'B', { size: 10, weight: 800, fill: '#b42318', cls: 'x' });
    } else {
      s += `<circle cx="${cx}" cy="${cy}" r="46" fill="#f6f8fb" stroke="#7c8799" stroke-width="2"/>`;
      [[-18, -14, '#3b74ad'], [16, -18, '#d9a13b'], [-14, 18, '#2f9e5a'], [18, 16, '#8b5cf6']].forEach(([dx, dy, c]) =>
        s += `<ellipse cx="${cx + dx}" cy="${cy + dy}" rx="17" ry="13" fill="${c}" opacity="0.6"/>`);
    }
    s += t(cx, 200, name, { weight: 800, size: 13 });
    s += t(cx, 218, ana, { size: 12, italic: true, fill: col, cls: 'x', weight: 700 });
    s += t(cx, 236, size, { size: 11, cls: 'dg-muted' });
    if (i < steps.length - 1) s += IMM.arrow(cx + 58, cy, cx + W - 58, cy);
  });
  s += `<circle r="6" fill="#111827" opacity="0.8"><animateMotion dur="7s" repeatCount="indefinite" path="M75,262 L800,262"/></circle>`;
  s += `<line x1="75" y1="262" x2="800" y2="262" stroke="#c9d0da" stroke-width="2" stroke-dasharray="4 5"/>`;
  s += t(440, 292, 'About 2 metres of DNA folded into a nucleus about 10 micrometres across, without tangling', { size: 13, weight: 700 });
  return svg(880, 306, 'Chromatin packing from DNA to nucleosomes, loops, TADs, compartments and chromosome territories', s);
};

/* ---------- 2. Open vs closed chromatin ---------- */
DIAGRAMS.openClosed = function () {
  const { t, box, svg } = IMM;
  let s = '';
  /* OPEN */
  s += box(10, 10, 425, 300, '#eefaf2', '#2f9e5a', 14);
  s += t(222, 40, 'OPEN (euchromatin)', { weight: 800, size: 16, fill: '#17603a', cls: 'x' });
  s += t(222, 60, 'genes can be read', { size: 12, italic: true, fill: '#17603a', cls: 'x' });
  s += `<path d="M30,160 C80,150 120,170 170,160 S260,150 300,160 S380,170 415,160" stroke="#3b74ad" stroke-width="2.5" fill="none"/>`;
  [70, 330, 395].forEach(x => {
    s += `<circle cx="${x}" cy="160" r="20" fill="#efe3ff" stroke="#8b5cf6" stroke-width="2.2"/>`;
    s += `<line x1="${x}" y1="140" x2="${x}" y2="118" stroke="#2f9e5a" stroke-width="2"/><circle cx="${x}" cy="113" r="7" fill="#2f9e5a"/>`;
    s += t(x, 117, 'ac', { size: 8.5, weight: 800, fill: '#fff', cls: 'x' });
  });
  /* gap with TF and Pol II */
  s += `<rect x="150" y="128" width="44" height="28" rx="8" fill="#ffe8c2" stroke="#c98a1f" stroke-width="1.8"/>` + t(172, 147, 'TF', { size: 12, weight: 800, fill: '#8a5a00', cls: 'x' });
  s += `<ellipse cx="250" cy="136" rx="34" ry="22" fill="#dbeafe" stroke="#3b74ad" stroke-width="1.8"/>` + t(250, 141, 'Pol II', { size: 12, weight: 800, fill: '#1d4f82', cls: 'x' });
  s += `<circle r="5" fill="#2f9e5a"><animateMotion dur="2.4s" repeatCount="indefinite" path="M250,158 L250,230"/><animate attributeName="opacity" values="1;0" dur="2.4s" repeatCount="indefinite"/></circle>`;
  s += t(250, 245, 'RNA made', { size: 11.5, weight: 700, fill: '#17603a', cls: 'x' });
  s += t(222, 278, 'Spaced spools · acetyl tags · DNA reachable', { size: 12.5, weight: 700, fill: '#17603a', cls: 'x' });
  /* CLOSED */
  s += box(445, 10, 425, 300, '#fdeeee', '#d64545', 14);
  s += t(657, 40, 'CLOSED (heterochromatin)', { weight: 800, size: 16, fill: '#b42318', cls: 'x' });
  s += t(657, 60, 'genes stay silent', { size: 12, italic: true, fill: '#b42318', cls: 'x' });
  for (let r = 0; r < 3; r++) for (let c = 0; c < 8; c++) {
    const x = 500 + c * 44 + (r % 2) * 22, y = 120 + r * 38;
    if (x > 840) continue;
    s += `<circle cx="${x}" cy="${y}" r="20" fill="#efe3ff" stroke="#8b5cf6" stroke-width="2"/>`;
    if ((r + c) % 3 === 0) s += `<circle cx="${x + 13}" cy="${y - 14}" r="7" fill="#d64545"/>` + t(x + 13, y - 11, 'me', { size: 7.5, weight: 800, fill: '#fff', cls: 'x' });
  }
  s += `<rect x="600" y="222" width="114" height="28" rx="8" fill="#fff" stroke="#d64545" stroke-width="1.8" stroke-dasharray="4 3"/>` + t(657, 241, 'Pol II: no entry', { size: 11.5, weight: 800, fill: '#b42318', cls: 'x' });
  s += t(657, 278, 'Packed spools · methyl locks · DNA hidden', { size: 12.5, weight: 700, fill: '#b42318', cls: 'x' });
  return svg(880, 320, 'Open chromatin with spaced acetylated nucleosomes versus closed, packed, methylated chromatin', s);
};

/* ---------- 3. Loop extrusion (animated) ---------- */
DIAGRAMS.loopExtrusion = function () {
  const { t, box, svg } = IMM;
  const D = '9s', KT = '0;0.65;0.9;1', RX = 440, RY = 250;
  const loop = (w, h) => `M${RX - 10},${RY} C${RX - 10 - w},${RY - h} ${RX + 10 + w},${RY - h} ${RX + 10},${RY}`;
  let s = '';
  s += `<line x1="30" y1="${RY}" x2="${RX - 10}" y2="${RY}" stroke="#3b74ad" stroke-width="3"/>`;
  s += `<line x1="${RX + 10}" y1="${RY}" x2="850" y2="${RY}" stroke="#3b74ad" stroke-width="3"/>`;
  s += `<path d="${loop(4, 8)}" stroke="#3b74ad" stroke-width="3" fill="none"><animate attributeName="d" values="${loop(4, 8)};${loop(120, 215)};${loop(120, 215)};${loop(4, 8)}" keyTimes="${KT}" dur="${D}" repeatCount="indefinite"/></path>`;
  /* CTCF anchors + E/P ride toward the ring */
  const mover = (x0, dx, dir, label, lcol, lbg) => {
    const tri = dir > 0 ? `${x0 - 10},${RY - 11} ${x0 + 10},${RY} ${x0 - 10},${RY + 11}` : `${x0 + 10},${RY - 11} ${x0 - 10},${RY} ${x0 + 10},${RY + 11}`;
    let g = `<polygon points="${tri}" fill="#d64545"/>`;
    g += t(x0, RY + 30, 'CTCF', { size: 11, weight: 800, fill: '#b42318', cls: 'x' });
    const px = x0 - dir * 34;
    g += `<rect x="${px - 30}" y="${RY + 38}" width="60" height="22" rx="11" fill="${lbg}" stroke="${lcol}" stroke-width="1.6"/>` + t(px, RY + 53, label, { size: 11, weight: 800, fill: lcol, cls: 'x' });
    return `<g>${g}<animateTransform attributeName="transform" type="translate" values="0,0;${dx},0;${dx},0;0,0" keyTimes="${KT}" dur="${D}" repeatCount="indefinite"/></g>`;
  };
  s += mover(150, 268, 1, 'enhancer', '#8a5a00', '#ffe8c2');
  s += mover(730, -268, -1, 'promoter', '#17603a', '#dcf5e6');
  /* cohesin ring */
  s += `<ellipse cx="${RX}" cy="${RY}" rx="22" ry="13" fill="none" stroke="#5b6577" stroke-width="5"/>`;
  s += `<line x1="${RX + 18}" y1="${RY - 10}" x2="${RX + 62}" y2="${RY - 34}" stroke="#5b6577" stroke-width="1.5"/>` + t(RX + 66, RY - 34, 'cohesin ring', { size: 12, weight: 800, fill: '#3c4454', cls: 'x', anchor: 'start' });
  /* message once anchors meet */
  s += `<g opacity="0">${box(RX - 150, 340, 300, 34, '#dcf5e6', '#2f9e5a', 17)}${t(RX, 362, 'Stopped by CTCF: enhancer meets promoter', { size: 13, weight: 800, fill: '#17603a', cls: 'x' })}<animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;0.6;0.66;0.9;1" dur="${D}" repeatCount="indefinite"/></g>`;
  s += t(150, 40, '▶ ◀', { size: 22, weight: 800, fill: '#d64545', cls: 'x' });
  s += t(150, 62, 'CTCF sites must face each other', { size: 12, weight: 700, fill: '#b42318', cls: 'x' });
  s += t(730, 40, 'Reel in DNA', { size: 15, weight: 800 });
  s += t(730, 62, 'until both sides hit CTCF', { size: 12, cls: 'dg-muted' });
  return svg(880, 388, 'Cohesin extrudes a loop of DNA until it stops at two CTCF sites that face each other, bringing an enhancer to a promoter', s);
};

/* ---------- 4. Reading a Hi-C map ---------- */
DIAGRAMS.hicMap = function () {
  const { t, svg } = IMM;
  const N = 48, C = 6.5, X0 = 40, Y0 = 30;
  const tads = [[0, 11], [12, 23], [24, 35], [36, 47]];
  const comp = i => (Math.floor(i / 12) % 2 === 0 ? 'A' : 'B');
  const tadOf = i => tads.findIndex(([a, b]) => i >= a && i <= b);
  let s = '';
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
    const d = Math.abs(i - j);
    let v = Math.exp(-d / 6) * 0.75;
    if (tadOf(i) === tadOf(j)) v += 0.28;
    if (comp(i) === comp(j) && tadOf(i) !== tadOf(j)) v += 0.12;
    tads.forEach(([a, b]) => { const inA = (r, c) => r - a >= 0 && r - a <= 1 && b - c >= 0 && b - c <= 1; if (inA(i, j) || inA(j, i)) v += 0.75; });
    v = Math.min(1, v);
    s += `<rect x="${(X0 + j * C).toFixed(1)}" y="${(Y0 + i * C).toFixed(1)}" width="${C + 0.3}" height="${C + 0.3}" fill="#d64545" opacity="${(0.06 + v * 0.94).toFixed(2)}"/>`;
  }
  s += `<rect x="${X0}" y="${Y0}" width="${N * C}" height="${N * C}" fill="none" stroke="#7c8799" stroke-width="1.5"/>`;
  s += t(X0 + N * C / 2, Y0 + N * C + 22, 'position along the chromosome →', { size: 11.5, cls: 'dg-muted' });
  /* callouts */
  const L = X0 + N * C + 40;
  const call = (px, py, ty, head, body, col) =>
    `<line x1="${px}" y1="${py}" x2="${L - 6}" y2="${ty - 4}" stroke="${col}" stroke-width="1.6" stroke-dasharray="4 3"/><circle cx="${px}" cy="${py}" r="4" fill="${col}"/>` +
    t(L, ty, head, { size: 14, weight: 800, anchor: 'start', fill: col, cls: 'x' }) + t(L, ty + 18, body, { size: 12, anchor: 'start', cls: 'dg-muted' });
  s += call(X0 + 6 * C, Y0 + 6 * C, 60, 'Diagonal', 'every spot touches its next-door neighbours', '#3c4454');
  s += call(X0 + 20 * C, Y0 + 16 * C, 130, 'Squares on the diagonal = TADs', 'regions that touch each other more than outside', '#2f9e5a');
  s += call(X0 + 35 * C, Y0 + 25 * C, 200, 'Bright dot at a square\'s corner = loop', 'the two ends held together (usually CTCF + cohesin)', '#d64545');
  s += call(X0 + 42 * C, Y0 + 18 * C, 270, 'Faint checkerboard = A/B compartments', 'open regions touch open, closed touch closed', '#8b5cf6');
  s += `<circle cx="${X0 + 35 * C}" cy="${Y0 + 25 * C}" r="9" fill="none" stroke="#111827" stroke-width="2"><animate attributeName="r" values="7;12;7" dur="2s" repeatCount="indefinite"/></circle>`;
  s += t(L, 340, 'Hi-C counts how often every pair of positions touches.', { size: 12.5, weight: 700, anchor: 'start' });
  s += t(L, 358, 'Darker = touch more often.', { size: 12.5, anchor: 'start', cls: 'dg-muted' });
  return svg(880, 380, 'How to read a Hi-C contact map: diagonal, TAD squares, loop corner dots and compartment checkerboard', s);
};

/* ---------- 5. TAD walls, hijacking and enhancer amplification ---------- */
DIAGRAMS.tadHijack = function () {
  const { t, box, svg } = IMM;
  const B = 220;
  const tri = (a, b, col, op) => `<polygon points="${a},${B} ${(a + b) / 2},${B - (b - a) * 0.6} ${b},${B}" fill="${col}" opacity="${op}"/>`;
  const gene = (x, label, fill, stroke, fg) => `<rect x="${x - 18}" y="${B + 4}" width="36" height="16" rx="4" fill="${fill}" stroke="${stroke}" stroke-width="1.6"/>` + t(x, B + 16, label, { size: 10, weight: 800, fill: fg, cls: 'x' });
  const E = (x) => gene(x, 'E', '#ffe8c2', '#c98a1f', '#8a5a00');
  const arc = (x1, x2, col, h, dash, id) => `<path${id ? ` id="${id}"` : ''} d="M${x1},${B} Q${(x1 + x2) / 2},${B - h} ${x2},${B}" stroke="${col}" stroke-width="2.6" fill="none"${dash ? ' stroke-dasharray="5 4"' : ''}/>`;
  const wall = (x, gone) => `<polygon points="${x - 7},${B + 30} ${x},${B + 24} ${x},${B + 36}" fill="#d64545" opacity="${gone ? 0.25 : 1}"/><polygon points="${x + 7},${B + 30} ${x},${B + 24} ${x},${B + 36}" fill="#d64545" opacity="${gone ? 0.25 : 1}"/>`;
  let s = '';
  const titles = [['1 · Normal', 'the wall keeps the enhancer in its room'], ['2 · Wall lost: hijack', 'enhancer now reaches the oncogene'], ['3 · Enhancer copied', 'AR in castration-resistant cancer']];
  titles.forEach(([a, b], i) => {
    const x0 = 10 + i * 290;
    s += box(x0, 10, 280, 310, '#f6f8fb', '#c9d0da', 14);
    s += t(x0 + 140, 38, a, { weight: 800, size: 15, fill: '#1d2330', cls: 'x' });
    s += t(x0 + 140, 300, b, { size: 12, italic: true, fill: '#5b6577', cls: 'x' });
    s += `<line x1="${x0 + 15}" y1="${B}" x2="${x0 + 265}" y2="${B}" stroke="#3b74ad" stroke-width="2.4"/>`;
  });
  /* panel 1 */
  let x0 = 10;
  s += tri(x0 + 20, x0 + 140, '#2f9e5a', 0.35) + tri(x0 + 140, x0 + 260, '#3b74ad', 0.25);
  s += arc(x0 + 50, x0 + 112, '#2f9e5a', 70) + arc(x0 + 50, x0 + 135, '#9aa3b2', 95, true);
  s += t(x0 + 140, B - 86, '✕', { size: 20, weight: 800, fill: '#d64545', cls: 'x' });
  s += E(x0 + 50) + gene(x0 + 112, 'gene', '#dcf5e6', '#2f9e5a', '#17603a') + gene(x0 + 215, 'ONC', '#ffe3e3', '#d64545', '#b42318') + wall(x0 + 140);
  s += t(x0 + 140, B + 58, 'CTCF wall', { size: 11, weight: 700, fill: '#b42318', cls: 'x' });
  /* panel 2 */
  x0 = 300;
  s += tri(x0 + 20, x0 + 260, '#d9a13b', 0.25);
  s += arc(x0 + 50, x0 + 215, '#d64545', 170, false, 'hjArc');
  s += `<circle r="6" fill="#d64545"><animateMotion dur="2.5s" repeatCount="indefinite"><mpath href="#hjArc"/></animateMotion></circle>`;
  s += E(x0 + 50) + gene(x0 + 112, 'gene', '#dcf5e6', '#2f9e5a', '#17603a') + gene(x0 + 215, 'ONC', '#ffe3e3', '#d64545', '#b42318') + wall(x0 + 140, true);
  s += t(x0 + 140, B + 58, 'wall deleted', { size: 11, weight: 700, fill: '#b42318', cls: 'x' });
  /* panel 3 */
  x0 = 590;
  s += tri(x0 + 20, x0 + 260, '#3b74ad', 0.2);
  [40, 76, 112].forEach((d, k) => {
    s += arc(x0 + d, x0 + 222, '#c98a1f', 120 - k * 22, false, `amp${k}`);
    s += `<circle r="5" fill="#c98a1f"><animateMotion dur="2.4s" begin="${k * 0.5}s" repeatCount="indefinite"><mpath href="#amp${k}"/></animateMotion></circle>`;
    s += E(x0 + d);
  });
  s += gene(x0 + 222, 'AR', '#dbeafe', '#3b74ad', '#1d4f82');
  s += t(x0 + 76, B + 46, '×3 copies', { size: 11, weight: 800, fill: '#8a5a00', cls: 'x' });
  s += t(x0 + 140, B + 66, '~650 kb upstream of AR', { size: 11, cls: 'dg-muted' });
  return svg(880, 330, 'TAD boundaries keep enhancers with their own genes; losing a boundary lets an enhancer hijack an oncogene; copying an enhancer boosts AR', s);
};

/* ---------- 6. Histone marks as genome-browser tracks ---------- */
DIAGRAMS.markTracks = function () {
  const { t, svg } = IMM;
  const XL = 150, XR = 860, TOP = 112, SP = 44, TH = 30;
  const g = (x, c, w) => Math.exp(-(((x - c) / w) ** 2));
  const sg = z => 1 / (1 + Math.exp(-z));
  const wig = (x, k) => 0.07 * Math.sin(x / 5 + k) + 0.05 * Math.sin(x / 13 + 2 * k);
  const tracks = [
    ['ATAC', 'open DNA', '#64748b', x => g(x, 220, 9) + g(x, 342, 9)],
    ['H3K4me1', 'enhancer (primed)', '#d9a13b', x => 0.8 * g(x, 203, 20) + 0.8 * g(x, 240, 20) + 0.4 * g(x, 300, 16) + 0.45 * g(x, 392, 20)],
    ['H3K27ac', 'switched ON', '#2f9e5a', x => 0.85 * g(x, 207, 12) + 0.85 * g(x, 234, 12) + g(x, 328, 11) + 0.8 * g(x, 358, 13)],
    ['H3K4me3', 'active promoter', '#3b74ad', x => g(x, 350, 13) + 0.55 * g(x, 375, 15)],
    ['H3K36me3', 'gene being read', '#8b5cf6', x => sg((x - 375) / 8) * sg((600 - x) / 8) * (0.3 + 0.6 * Math.min(1, Math.max(0, (x - 375) / 225)) + wig(x, 1))],
    ['H3K27me3', 'Polycomb silence', '#d64545', x => sg((x - 655) / 7) * sg((775 - x) / 7) * (0.75 + wig(x, 2))],
    ['H3K9me3', 'deep silence', '#7f1d1d', x => sg((x - 793) / 5) * (0.85 + wig(x, 3))]
  ];
  let s = '';
  /* region bands */
  const bands = [[190, 252, 'Enhancer'], [318, 382, 'Promoter'], [382, 605, 'Gene body'], [645, 782, 'Silent gene'], [785, 860, 'Repeats']];
  bands.forEach(([a, b, name], i) => {
    s += `<rect x="${a}" y="${TOP - 6}" width="${b - a}" height="${tracks.length * SP + 4}" fill="${i % 2 ? '#94a3b8' : '#cbd5e1'}" opacity="0.14"/>`;
    s += t((a + b) / 2, TOP + tracks.length * SP + 18, name, { size: 11.5, weight: 800, cls: 'dg-muted' });
  });
  /* gene model */
  const GY = 66;
  s += `<line x1="${XL}" y1="${GY}" x2="${XR}" y2="${GY}" stroke="#7c8799" stroke-width="2"/>`;
  s += `<rect x="202" y="${GY - 9}" width="38" height="18" rx="4" fill="#ffe8c2" stroke="#c98a1f" stroke-width="1.6"/>` + t(221, GY - 18, 'enhancer', { size: 11, weight: 700, fill: '#8a5a00', cls: 'x' });
  s += `<path d="M342,${GY} L342,${GY - 26} L366,${GY - 26}" fill="none" stroke="#1d4f82" stroke-width="2" marker-end="url(#im-ar)"/>` + t(342, GY - 34, 'TSS', { size: 11, weight: 700, fill: '#1d4f82', cls: 'x' });
  [[344, 376], [420, 448], [498, 520], [568, 600]].forEach(([a, b]) => s += `<rect x="${a}" y="${GY - 8}" width="${b - a}" height="16" rx="2" fill="#3b74ad"/>`);
  s += t(485, GY - 18, 'active gene →', { size: 11, weight: 700, fill: '#1d4f82', cls: 'x' });
  [[680, 702], [728, 744], [758, 776]].forEach(([a, b]) => s += `<rect x="${a}" y="${GY - 8}" width="${b - a}" height="16" rx="2" fill="#9aa3b2"/>`);
  s += t(714, GY - 18, 'silent gene', { size: 11, weight: 700, cls: 'dg-muted' });
  for (let x = 796; x < 858; x += 8) s += `<rect x="${x}" y="${GY - 7}" width="5" height="14" fill="#7f1d1d" opacity="0.55"/>`;
  s += t(826, GY - 18, 'repeats', { size: 11, weight: 700, fill: '#7f1d1d', cls: 'x' });
  s += t(12, GY + 4, 'DNA', { size: 12.5, weight: 800, anchor: 'start' });
  /* tracks */
  tracks.forEach(([name, sub, col, f], i) => {
    const base = TOP + i * SP + TH;
    let d = `M${XL},${base}`;
    for (let x = XL; x <= XR; x += 2) d += ` L${x},${(base - Math.max(0, Math.min(1.05, f(x))) * TH).toFixed(1)}`;
    d += ` L${XR},${base} Z`;
    s += `<line x1="${XL}" y1="${base}" x2="${XR}" y2="${base}" stroke="${col}" stroke-width="1" opacity="0.5"/>`;
    s += `<path d="${d}" fill="${col}" opacity="0.85"/>`;
    s += t(12, base - 14, name, { size: 12.5, weight: 800, anchor: 'start', fill: col, cls: 'x' });
    s += t(12, base, sub, { size: 10.5, anchor: 'start', cls: 'dg-muted' });
  });
  /* sweeping read-down cursor */
  s += `<line y1="${GY - 40}" y2="${TOP + tracks.length * SP}" stroke="#111827" stroke-width="1.5" stroke-dasharray="3 3" opacity="0.6"><animate attributeName="x1" values="${XL};${XR};${XL}" dur="14s" repeatCount="indefinite"/><animate attributeName="x2" values="${XL};${XR};${XL}" dur="14s" repeatCount="indefinite"/></line>`;
  return svg(880, TOP + tracks.length * SP + 30, 'Genome-browser tracks showing where ATAC signal and six histone marks sit across an enhancer, an active gene, a silent gene and repeats', s);
};
