'use strict';
/* Machine Learning · Branch 1 diagrams (uses IMM helpers from diagram-immuno.js) */

/* ---------- 1. The learning loop (animated) ---------- */
DIAGRAMS.learningLoop = function () {
  const { t, box, svg } = IMM;
  let s = '';
  const CX = 440, CY = 190, RX = 300, RY = 118;
  const nodes = [
    ['DATA', 'examples + answers', '#eef4ff', '#3b74ad', -90],
    ['GUESS', 'model predicts', '#f4eeff', '#7a52b8', -18],
    ['GRADE', 'loss = how wrong', '#fde8e8', '#d64545', 54],
    ['NUDGE', 'gradient says which way', '#fff6e8', '#c98a1f', 126],
    ['REPEAT', 'with updated weights', '#eaf7ef', '#2f9e5a', 198]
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
  s += t(CX, 350, 'Learning is just this loop, run thousands or millions of times.', { size: 13, italic: true, fill: '#7c8799', cls: 'x' });
  return svg(880, 366, 'The machine learning loop: data, guess, grade, nudge, repeat', s);
};

/* ---------- 2. Gradient descent and learning rate ---------- */
DIAGRAMS.gradDescent = function () {
  const { t, box, svg } = IMM;
  let s = '';
  const panels = [
    ['TOO SMALL', 'crawls, may never arrive', '#eef4ff', '#3b74ad', [-1.8, -1.6, -1.4, -1.2, -1.0, -0.8, -0.6]],
    ['JUST RIGHT', 'steady, then settles', '#eaf7ef', '#2f9e5a', [-1.8, -0.9, -0.35, -0.1, 0]],
    ['TOO BIG', 'overshoots and bounces away', '#fde8e8', '#d64545', [-1.2, 1.4, -1.8, 2.2]]
  ];
  panels.forEach(([title, sub, f, k, xs], i) => {
    const X0 = 20 + i * 288, W = 272, base = 232, cx = X0 + W / 2, sx = 62, sy = 46;
    const P = x => [cx + x * sx, base - 20 - (2.4 - x * x * 0.6) * 0 - (x * x) * sy * 0.62];
    s += box(X0, 16, W, 268, f, k);
    s += t(cx, 42, title, { size: 15, weight: 800, fill: k, cls: 'x' });
    s += t(cx, 60, sub, { size: 11.5, italic: true });
    /* the bowl */
    let d = '';
    for (let x = -2.1; x <= 2.1; x += 0.15) { const [px, py] = P(x); d += `${d ? 'L' : 'M'}${px.toFixed(1)},${py.toFixed(1)}`; }
    s += `<path d="${d}" fill="none" stroke="${IMM.G}" stroke-width="2.4"/>`;
    s += t(cx, base + 24, 'weight', { size: 11, fill: '#7c8799', cls: 'x' });
    s += `<text transform="translate(${X0 + 12} 150) rotate(-90)" text-anchor="middle" font-size="11" class="dg-muted">loss</text>`;
    const pts = xs.map(x => P(x).map(v => v.toFixed(1)).join(','));
    s += `<polyline points="${pts.join(' ')}" fill="none" stroke="${k}" stroke-width="1.6" stroke-dasharray="4 3"/>`;
    pts.forEach(p => { const [a, b] = p.split(','); s += `<circle cx="${a}" cy="${b}" r="3.5" fill="${k}"/>`; });
    const path = 'M' + pts.join(' L');
    s += `<circle r="8" fill="#e0752d"><animateMotion dur="4s" begin="${i * 0.3}s" repeatCount="indefinite" path="${path}" keyPoints="0;1" keyTimes="0;1" calcMode="linear"/></circle>`;
  });
  s += t(440, 312, 'The ball only feels the slope under its feet (the gradient). The learning rate is the size of each step.', { size: 12.5, weight: 700, fill: '#7a52b8', cls: 'x' });
  return svg(880, 328, 'Gradient descent with three learning rates: too small, just right, too big', s);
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
  s += t(L + 0.78 * (R - L), T + 42, 'memorising the training set', { size: 11, fill: '#b02a2a', cls: 'x' });
  s += `<circle r="6" fill="#e0752d"><animateMotion dur="6s" repeatCount="indefinite" path="M${pts(va).split(' ').join(' L')}"/></circle>`;
  s += `<circle r="6" fill="#3b74ad"><animateMotion dur="6s" repeatCount="indefinite" path="M${pts(tr).split(' ').join(' L')}"/></circle>`;
  /* legend / explanation */
  s += box(600, 40, 270, 70, '#eef4ff', '#3b74ad', 10);
  s += t(616, 64, 'Training loss', { size: 13.5, weight: 800, anchor: 'start', fill: '#1d4f82', cls: 'x' });
  s += t(616, 84, 'error on data the model studies.', { size: 11.5, anchor: 'start' });
  s += t(616, 100, 'It can always keep falling.', { size: 11.5, anchor: 'start' });
  s += box(600, 126, 270, 70, '#fff6e8', '#c98a1f', 10);
  s += t(616, 150, 'Validation loss', { size: 13.5, weight: 800, anchor: 'start', fill: '#8a5a00', cls: 'x' });
  s += t(616, 170, 'error on data it has never seen.', { size: 11.5, anchor: 'start' });
  s += t(616, 186, 'This is the one that counts.', { size: 11.5, anchor: 'start' });
  s += box(600, 212, 270, 70, '#fde8e8', '#d64545', 10);
  s += t(616, 236, 'The gap is the warning.', { size: 13.5, weight: 800, anchor: 'start', fill: '#b02a2a', cls: 'x' });
  s += t(616, 256, 'Training keeps improving while', { size: 11.5, anchor: 'start' });
  s += t(616, 272, 'validation gets worse.', { size: 11.5, anchor: 'start' });
  return svg(880, 306, 'Training loss keeps falling while validation loss rises: overfitting', s);
};

/* ---------- 4. Three-way split ---------- */
DIAGRAMS.splits = function () {
  const { t, box, svg } = IMM;
  let s = '';
  s += box(20, 40, 520, 54, '#dbeafe', '#3b74ad', 8) + t(280, 74, 'TRAIN  ~70%', { size: 16, weight: 800, fill: '#1d4f82', cls: 'x' });
  s += box(540, 40, 150, 54, '#ffe8c2', '#c98a1f', 8) + t(615, 74, 'VALIDATE ~15%', { size: 14, weight: 800, fill: '#8a5a00', cls: 'x' });
  s += box(690, 40, 170, 54, '#fde0e0', '#d64545', 8) + t(775, 74, 'TEST ~15%', { size: 15, weight: 800, fill: '#b02a2a', cls: 'x' });
  const rows = [
    ['📘 Practice problems', 'The model learns from these. Weights change.', 150, '#3b74ad'],
    ['📝 Mock exam', 'You peek at the score to tune choices (learning rate, model size, when to stop).', 150, '#c98a1f'],
    ['🎓 Final exam', 'Used ONCE at the very end. Never tune on it.', 150, '#d64545']
  ];
  const xs = [20, 300, 580];
  rows.forEach(([a, b, y, k], i) => {
    s += box(xs[i], 120, 270, 120, '#f7f8fa', k);
    s += t(xs[i] + 135, 148, a, { size: 14, weight: 800, fill: k, cls: 'x' });
    const w = b.split(' '), ln = []; let cur = '';
    w.forEach(x => { if ((cur + ' ' + x).trim().length > 36) { ln.push(cur); cur = x; } else cur = (cur + ' ' + x).trim(); });
    ln.push(cur);
    s += t(xs[i] + 135, 174, ln, { size: 12, lh: 16 });
  });
  s += box(20, 258, 840, 52, '#fff6e8', '#c98a1f', 10);
  s += t(440, 280, 'Biology trap: if related proteins (or cells from one patient) land on BOTH sides,', { size: 12.5, weight: 700, fill: '#8a5a00', cls: 'x' });
  s += t(440, 298, 'the test is secretly easy. Split by family or by patient, not at random.', { size: 12.5, weight: 700, fill: '#8a5a00', cls: 'x' });
  return svg(880, 326, 'Train, validation and test splits and their roles', s);
};

/* ---------- 5. Confusion matrix and metrics ---------- */
DIAGRAMS.confusion = function () {
  const { t, box, svg } = IMM;
  let s = '';
  const X = 150, Y = 80, W = 130, H = 90;
  s += t(X + W, 44, 'MODEL SAYS', { size: 12, weight: 800, fill: '#7c8799', cls: 'x' });
  s += t(X + W / 2, 68, 'positive', { size: 12, weight: 700 }) + t(X + W * 1.5, 68, 'negative', { size: 12, weight: 700 });
  s += `<text transform="translate(60 ${Y + H}) rotate(-90)" text-anchor="middle" font-size="12" font-weight="800" class="dg-muted">TRUTH</text>`;
  s += t(X - 12, Y + H / 2 + 4, 'positive', { size: 12, weight: 700, anchor: 'end' }) + t(X - 12, Y + H * 1.5 + 4, 'negative', { size: 12, weight: 700, anchor: 'end' });
  const cells = [
    ['TP', 'caught it', '#dcf3e5', '#2f9e5a', 0, 0], ['FN', 'missed it', '#fde0e0', '#d64545', 1, 0],
    ['FP', 'false alarm', '#ffe8c2', '#c98a1f', 0, 1], ['TN', 'correctly ignored', '#eef4ff', '#3b74ad', 1, 1]
  ];
  cells.forEach(([a, b, f, k, c, r]) => {
    const x = X + c * W, y = Y + r * H;
    s += box(x, y, W, H, f, k, 8) + t(x + W / 2, y + 42, a, { size: 22, weight: 800, fill: k, cls: 'x' }) + t(x + W / 2, y + 64, b, { size: 11.5 });
  });
  const F = [
    ['PRECISION', 'TP / (TP + FP)', 'Of my alarms, how many were real?', '#c98a1f', '#fff6e8'],
    ['RECALL', 'TP / (TP + FN)', 'Of the real ones, how many did I catch?', '#2f9e5a', '#eaf7ef'],
    ['ACCURACY', '(TP + TN) / all', 'Lies when one class is rare: 99% negatives means "always negative" scores 99%.', '#d64545', '#fde8e8']
  ];
  F.forEach(([a, b, c, k, f], i) => {
    const y = 36 + i * 90, w = c.split(' '), ln = []; let cur = '';
    w.forEach(x => { if ((cur + ' ' + x).trim().length > 44) { ln.push(cur); cur = x; } else cur = (cur + ' ' + x).trim(); });
    ln.push(cur);
    s += box(440, y, 420, 80, f, k, 10);
    s += t(456, y + 22, a, { size: 13.5, weight: 800, anchor: 'start', fill: k, cls: 'x' }) + t(560, y + 22, b, { size: 12.5, anchor: 'start', weight: 600 });
    s += t(456, y + 42, ln, { size: 11.5, lh: 15, anchor: 'start' });
  });
  return svg(880, 316, 'Confusion matrix with precision, recall and accuracy', s);
};
