'use strict';
/* Machine Learning · Branch 1 diagrams (uses IMM helpers from diagram-immuno.js) */

/* ---------- 1. The learning loop (animated) ---------- */
DIAGRAMS.learningLoop = function () {
  const { t, box, svg } = IMM;
  let s = '';
  const CX = 440, CY = 190, RX = 300, RY = 118;
  const nodes = [
    ['DATA', 'cells + right answers', '#eef4ff', '#3b74ad', -90],
    ['GUESS', 'tumour or healthy?', '#f4eeff', '#7a52b8', -18],
    ['GRADE', 'how wrong was it?', '#fde8e8', '#d64545', 54],
    ['NUDGE', 'adjust the weights', '#fff6e8', '#c98a1f', 126],
    ['REPEAT', 'thousands of times', '#eaf7ef', '#2f9e5a', 198]
  ];
  s += `<ellipse id="llPath" cx="${CX}" cy="${CY}" rx="${RX}" ry="${RY}" fill="none" stroke="${IMM.G}" stroke-width="2" stroke-dasharray="6 5"/>`;
  s += `<path id="llMove" d="M${CX},${CY - RY} A${RX},${RY} 0 1 1 ${CX},${CY + RY} A${RX},${RY} 0 1 1 ${CX},${CY - RY}" fill="none" stroke="none"/>`;
  nodes.forEach(([a, b, f, k, ang], i) => {
    const r = ang * Math.PI / 180, x = CX + RX * Math.cos(r), y = CY + RY * Math.sin(r);
    s += box(x - 78, y - 28, 156, 56, f, k);
    s += t(x, y - 4, a, { size: 14, weight: 800, fill: k, cls: 'x' });
    s += t(x, y + 15, b, { size: 11 });
  });
  s += t(CX, CY - 6, 'Guess. Grade.', { size: 20, weight: 800 });
  s += t(CX, CY + 20, 'Nudge. Repeat.', { size: 20, weight: 800, fill: '#7a52b8', cls: 'x' });
  s += `<circle r="8" fill="#e0752d"><animateMotion dur="8s" repeatCount="indefinite"><mpath href="#llMove"/></animateMotion></circle>`;
  return svg(880, 346, 'The machine learning loop: data, guess, grade, nudge, repeat', s);
};

/* ---------- 3. Overfitting: training vs validation loss ---------- */
DIAGRAMS.overfit = function () {
  const { t, box, svg } = IMM;
  let s = '';
  const L = 70, R = 560, T = 36, B = 270;
  s += `<line x1="${L}" y1="${B}" x2="${R}" y2="${B}" stroke="${IMM.G}" stroke-width="2"/><line x1="${L}" y1="${T}" x2="${L}" y2="${B}" stroke="${IMM.G}" stroke-width="2"/>`;
  s += t((L + R) / 2, B + 26, 'training time  →', { size: 12, fill: '#7c8799', cls: 'x' });
  s += `<text transform="translate(30 150) rotate(-90)" text-anchor="middle" font-size="12" class="dg-muted">loss (error)</text>`;
  const tr = [], va = [];
  for (let i = 0; i <= 40; i++) {
    const u = i / 40, x = L + u * (R - L);
    const trv = 20 + 170 * Math.exp(-3.2 * u), vav = trv + 10 + 260 * u * u * u;
    tr.push([x, B - 6 - trv * 0.75]);
    va.push([x, B - 6 - vav * 0.75]);
  }
  const pts = a => a.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');
  s += `<rect x="${L + 0.42 * (R - L)}" y="${T}" width="${(1 - 0.42) * (R - L)}" height="${B - T}" fill="#d64545" opacity="0.07"/>`;
  s += `<polyline points="${pts(tr)}" fill="none" stroke="#3b74ad" stroke-width="3"/>`;
  s += `<polyline points="${pts(va)}" fill="none" stroke="#e0752d" stroke-width="3"/>`;
  const sx = L + 0.42 * (R - L);
  s += `<line x1="${sx}" y1="${T}" x2="${sx}" y2="${B}" stroke="#2f9e5a" stroke-width="2" stroke-dasharray="5 4"/>`;
  s += t(sx, T - 8, 'best moment: stop here', { size: 12, weight: 800, fill: '#1f7a45', cls: 'x' });
  s += t(L + 0.78 * (R - L), T + 24, 'OVERFITTING', { size: 13, weight: 800, fill: '#b02a2a', cls: 'x' });
  s += t(L + 0.78 * (R - L), T + 42, 'memorising', { size: 14, fill: '#b02a2a', cls: 'x' });
  s += `<circle r="6" fill="#e0752d"><animateMotion dur="6s" repeatCount="indefinite" path="M${pts(va).split(' ').join(' L')}"/></circle>`;
  s += `<circle r="6" fill="#3b74ad"><animateMotion dur="6s" repeatCount="indefinite" path="M${pts(tr).split(' ').join(' L')}"/></circle>`;
  s += box(600, 56, 260, 84, '#eef4ff', '#3b74ad', 10) + t(730, 92, 'Cells it studied', { size: 17, weight: 800, fill: '#1d4f82', cls: 'x' }) + t(730, 118, 'keeps getting better', { size: 14, fill: '#1d4f82', cls: 'x' });
  s += box(600, 164, 260, 84, '#fff6e8', '#c98a1f', 10) + t(730, 200, 'New cells', { size: 17, weight: 800, fill: '#8a5a00', cls: 'x' }) + t(730, 226, 'gets better, then worse', { size: 14, fill: '#8a5a00', cls: 'x' });
  return svg(880, 306, 'Training loss keeps falling while validation loss rises: overfitting', s);
};

/* ---------- 4. Three-way split ---------- */
DIAGRAMS.splits = function () {
  const { t, box, svg } = IMM;
  const parts = [
    [20, 460, 'Practice', '70% of the cells', 'The model learns from these', 'called TRAIN', '#dbeafe', '#3b74ad', '#1d4f82'],
    [492, 180, 'Mock exam', '15%', 'You compare settings', 'called VALIDATION', '#ffe8c2', '#c98a1f', '#8a5a00'],
    [684, 176, 'Final exam', '15%', 'Opened once, at the end', 'called TEST', '#fde0e0', '#d64545', '#b02a2a']
  ];
  return svg(880, 200, 'Data split into practice, mock exam and final exam', parts.map(([x, w, a, b, c, d, f, k, ink]) =>
    box(x, 16, w, 100, f, k, 10) + t(x + w / 2, 60, a, { size: 21, weight: 800, fill: ink, cls: 'x' }) + t(x + w / 2, 88, b, { size: 15, fill: ink, cls: 'x' }) +
    t(x + w / 2, 146, c, { size: 14.5, weight: 700 }) + t(x + w / 2, 172, d, { size: 13, cls: 'dg-muted' })).join(''));
};

/* ---------- 5. Confusion matrix with real counts ---------- */
DIAGRAMS.confusion = function () {
  const { t, box, svg } = IMM;
  const X = 128, Y = 62, W = 158, H = 104;
  let s = t(X + W / 2, 46, 'Model says tumour', { size: 14, weight: 700 }) + t(X + W * 1.5, 46, 'Model says healthy', { size: 14, weight: 700 });
  s += t(X - 14, Y + H / 2 - 4, ['Really', 'tumour'], { size: 14, weight: 700, anchor: 'end' }) + t(X - 14, Y + H * 1.5 - 4, ['Really', 'healthy'], { size: 14, weight: 700, anchor: 'end' });
  [['6', 'caught', 'true positive', '#dcf3e5', '#2f9e5a', '#17603a', 0, 0], ['4', 'missed', 'false negative', '#fde0e0', '#d64545', '#b02a2a', 1, 0],
   ['2', 'false alarms', 'false positive', '#ffe8c2', '#c98a1f', '#8a5a00', 0, 1], ['988', 'rightly ignored', 'true negative', '#eef4ff', '#3b74ad', '#1d4f82', 1, 1]].forEach(([n, a, b, f, k, ink, c, r]) => {
    const x = X + c * W, y = Y + r * H;
    s += box(x + 3, y + 3, W - 6, H - 6, f, k, 10) + t(x + W / 2, y + 44, n, { size: 30, weight: 800, fill: ink, cls: 'x' }) + t(x + W / 2, y + 66, a, { size: 15, weight: 700, fill: ink, cls: 'x' }) + t(x + W / 2, y + 85, b, { size: 12, fill: ink, cls: 'x' });
  });
  [['Precision', 'Can I trust its alarms?', '6 of 8 alarms were real', '75%', '#fff6e8', '#c98a1f', '#8a5a00'],
   ['Recall', 'Did it miss any?', '6 of 10 tumour cells caught', '60%', '#eaf7ef', '#2f9e5a', '#17603a']].forEach(([a, b, c, n, f, k, ink], i) => {
    const y = Y + 3 + i * H;
    s += box(484, y, 380, H - 6, f, k, 10) + t(504, y + 31, a, { size: 18, weight: 800, anchor: 'start', fill: ink, cls: 'x' }) + t(504, y + 55, b, { size: 15, anchor: 'start', fill: ink, cls: 'x' }) + t(504, y + 78, c, { size: 14, anchor: 'start', fill: ink, cls: 'x' }) + t(808, y + 60, n, { size: 30, weight: 800, fill: ink, cls: 'x' });
  });
  return svg(880, 286, 'Of 1,000 cells: 6 tumour cells caught, 4 missed, 2 false alarms, 988 rightly ignored. Precision 75%, recall 60%', s);
};
