'use strict';
/* Wet Lab · Branch 1 diagrams (uses IMM helpers from diagram-immuno.js) */

/* ---------- 1. Anatomy of an experiment (animated flow) ---------- */
DIAGRAMS.expLogic = function () {
  const { t, box, svg } = IMM;
  let s = '';
  const steps = [
    ['1 · QUESTION', 'does drug X slow growth?', '#eef4ff', '#3b74ad'],
    ['2 · PREDICT', 'fewer cells with X', '#f4eeff', '#7a52b8'],
    ['3 · ONE CHANGE', 'drug vs vehicle', '#fff6e8', '#c98a1f'],
    ['4 · MEASURE', 'count cells on day 5', '#eaf7ef', '#2f9e5a'],
    ['5 · COMPARE', 'treated vs control, repeat', '#fde8e8', '#d64545']
  ];
  steps.forEach(([a, b, f, k], i) => {
    const x = 20 + i * 172;
    s += box(x, 44, 150, 74, f, k);
    s += t(x + 75, 74, a, { size: 12.5, weight: 800, fill: k, cls: 'x' });
    s += t(x + 75, 96, b, { size: 11.5 });
    if (i < 4) s += `<line x1="${x + 152}" y1="81" x2="${x + 168}" y2="81" stroke="${IMM.G}" stroke-width="2" marker-end="url(#im-ar)"/>`;
  });
  s += `<path id="elPath" d="M95,30 L783,30" fill="none" stroke="none"/>`;
  s += `<circle r="6" fill="#e0752d"><animateMotion dur="5s" repeatCount="indefinite"><mpath href="#elPath"/></animateMotion></circle>`;
  /* the fair fight */
  s += box(20, 150, 840, 150, '#f7f8fa', '#cbd2dc');
  s += t(440, 176, 'A fair fight: everything is identical EXCEPT the one thing you changed', { size: 13.5, weight: 800 });
  const plate = (cx, n, col, lbl) => {
    let p = `<ellipse cx="${cx}" cy="232" rx="62" ry="22" fill="#dbeafe" stroke="#3b74ad" stroke-width="2"/>`;
    [[-34, -3], [-17, 6], [0, -5], [17, 5], [34, -2], [-26, 9], [10, 10], [26, -9]].slice(0, n).forEach(([dx, dy]) => p += `<circle cx="${cx + dx}" cy="${232 + dy}" r="4.5" fill="${col}" opacity="0.8"/>`);
    return p + t(cx, 275, lbl, { size: 12.5, weight: 700 });
  };
  s += plate(200, 8, '#3b74ad', 'Control (vehicle only)');
  s += t(330, 238, '≠', { size: 26, weight: 800, fill: '#d64545', cls: 'x' });
  s += plate(460, 3, '#3b74ad', 'Treated (drug X)');
  s += t(700, 214, ['same cells · same dish', 'same day · same person'], { size: 12, lh: 17 });
  s += t(700, 262, 'ONLY the drug differs', { size: 13, weight: 800, fill: '#d64545', cls: 'x' });
  return svg(880, 314, 'The five steps of an experiment and the fair comparison at its centre', s);
};

/* ---------- 2. Controls on a bar chart ---------- */
DIAGRAMS.controlsBars = function () {
  const { t, box, svg } = IMM;
  let s = '';
  const base = 250, k = 1.9;
  const bars = [
    ['Untreated', 100, '#9aa6b8', ['Untreated']],
    ['Vehicle', 98, '#3b74ad', ['Vehicle', '(DMSO)']],
    ['Positive', 15, '#d64545', ['Positive', 'control']],
    ['Drug X', 55, '#e0752d', ['Test', 'drug X']]
  ];
  s += `<line x1="50" y1="${base}" x2="500" y2="${base}" stroke="${IMM.G}" stroke-width="2"/><line x1="50" y1="40" x2="50" y2="${base}" stroke="${IMM.G}" stroke-width="2"/>`;
  s += `<text transform="translate(26 150) rotate(-90)" text-anchor="middle" font-size="12" class="dg-muted">live cells (% of untreated)</text>`;
  bars.forEach(([n, v, c, lbl], i) => {
    const x = 80 + i * 105, h = v * k;
    s += `<rect x="${x}" y="${base - h}" width="72" height="${h}" rx="5" fill="${c}"/>`;
    s += t(x + 36, base - h - 8, v + '%', { size: 12.5, weight: 700 });
    s += t(x + 36, base + 20, lbl, { size: 12, weight: 600, lh: 15 });
  });
  s += `<line x1="116" y1="${base - 98 * k - 24}" x2="296" y2="${base - 98 * k - 24}" stroke="#2f9e5a" stroke-width="2" stroke-dasharray="5 4"/>`;
  s += t(206, base - 98 * k - 30, 'should match', { size: 11.5, weight: 700, fill: '#1f7a45', cls: 'x' });
  /* right-hand notes */
  const notes = [
    ['#9aa6b8', 'Untreated', 'Normal growth: the baseline.'],
    ['#3b74ad', 'Vehicle = negative control', 'Solvent only. Must match untreated.'],
    ['#d64545', 'Positive control', 'Known killer: assay CAN show a drop.'],
    ['#e0752d', 'Test drug', 'Compare with the VEHICLE, not untreated.']
  ];
  notes.forEach(([c, a, b], i) => {
    const y = 36 + i * 70;
    s += box(540, y, 330, 60, '#f7f8fa', '#cbd2dc', 10);
    s += `<rect x="540" y="${y}" width="9" height="60" rx="4" fill="${c}"/>`;
    s += t(560, y + 22, a, { size: 13, weight: 800, anchor: 'start' });
    s += t(560, y + 41, b, { size: 11, anchor: 'start' });
  });
  return svg(880, 316, 'Bar chart showing untreated, vehicle, positive control and test drug groups', s);
};

/* ---------- 3. Biological vs technical replicates ---------- */
DIAGRAMS.replicates = function () {
  const { t, box, cell, svg } = IMM;
  let s = '';
  s += box(20, 20, 410, 250, '#eaf7ef', '#2f9e5a');
  s += t(225, 50, 'BIOLOGICAL replicates', { size: 15, weight: 800, fill: '#1f7a45', cls: 'x' });
  s += t(225, 70, 'independent samples', { size: 12, italic: true, fill: '#1f7a45', cls: 'x' });
  [95, 225, 355].forEach((x, i) => {
    s += cell(x, 115, 22, '#dcf3e5', '#2f9e5a') + t(x, 160, ['Mouse ' + (i + 1), '(or flask ' + (i + 1) + ')'], { size: 11.5, lh: 14 });
    s += `<line x1="${x}" y1="185" x2="${x}" y2="205" stroke="${IMM.G}" stroke-width="2" marker-end="url(#im-ar)"/>`;
    s += `<circle cx="${x}" cy="215" r="7" fill="#2f9e5a"/>`;
  });
  s += t(225, 252, 'n = 3', { size: 17, weight: 800, fill: '#1f7a45', cls: 'x' });
  s += box(450, 20, 410, 250, '#fde8e8', '#d64545');
  s += t(655, 50, 'TECHNICAL replicates', { size: 15, weight: 800, fill: '#b02a2a', cls: 'x' });
  s += t(655, 70, 'the same sample measured again', { size: 12, italic: true, fill: '#b02a2a', cls: 'x' });
  s += cell(655, 115, 22, '#fde0e0', '#d64545') + t(655, 160, ['One mouse', '(or one flask)'], { size: 11.5, lh: 14 });
  [575, 655, 735].forEach(x => {
    s += `<line x1="655" y1="180" x2="${x}" y2="205" stroke="${IMM.G}" stroke-width="2" marker-end="url(#im-ar)"/>`;
    s += `<circle cx="${x}" cy="215" r="7" fill="#d64545"/>`;
  });
  s += t(655, 252, 'n = 1 (measured 3 times)', { size: 17, weight: 800, fill: '#b02a2a', cls: 'x' });
  s += t(440, 300, 'n counts independent samples, not how many times you pipetted.', { size: 13.5, weight: 800 });
  return svg(880, 318, 'Biological replicates are independent samples; technical replicates repeat one sample', s);
};

/* ---------- 4. Which test? ---------- */
DIAGRAMS.testPicker = function () {
  const { t, box, svg } = IMM;
  const wrap = (str, n) => { const ln = []; let cur = ''; str.split(' ').forEach(w => { if ((cur + ' ' + w).trim().length > n) { ln.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); }); ln.push(cur); return ln; };
  let s = '';
  s += box(340, 16, 200, 44, '#eef4ff', '#3b74ad');
  s += t(440, 43, 'What are you comparing?', { size: 13.5, weight: 800, fill: '#1d4f82', cls: 'x' });
  const cols = [
    ['Two groups', 'treated vs control', 't-test', '(Mann-Whitney if the data are not bell-shaped)', '#eaf7ef', '#2f9e5a'],
    ['Three or more groups', 'several doses or drugs', 'ANOVA', '+ a post-test (Dunnett vs control, Tukey for all pairs)', '#f4eeff', '#7a52b8'],
    ['Time until an event', 'survival, time to relapse', 'Kaplan–Meier', 'compare curves with the log-rank test', '#fff6e8', '#c98a1f'],
    ['Counts, yes / no', 'mutated or not, responder or not', 'Fisher\'s exact', '(or chi-square with large counts)', '#fde8e8', '#d64545'],
    ['Two measurements, one sample', 'dose vs response, gene A vs gene B', 'Regression', 'correlation: how strongly one tracks the other', '#e6f4f9', '#2b8cae']
  ];
  cols.forEach(([q, sub, test, note, f, k], i) => {
    const x = 20 + i * 172;
    s += `<path d="M440,60 V82 H${x + 75} V108" fill="none" stroke="${IMM.G}" stroke-width="1.8" marker-end="url(#im-ar)"/>`;
    s += box(x, 112, 150, 70, '#f7f8fa', '#cbd2dc');
    s += t(x + 75, 134, wrap(q, 18), { size: 12.5, weight: 800, lh: 15 });
    s += t(x + 75, 162, wrap(sub, 26), { size: 10.5, lh: 13, fill: '#7c8799', cls: 'x' });
    s += `<line x1="${x + 75}" y1="184" x2="${x + 75}" y2="206" stroke="${IMM.G}" stroke-width="1.8" marker-end="url(#im-ar)"/>`;
    s += box(x, 210, 150, 96, f, k);
    s += t(x + 75, 236, test, { size: 13.5, weight: 800, fill: k, cls: 'x' });
    const ln = wrap(note, 21);
    s += t(x + 75, 258, ln, { size: 10.5, lh: 13 });
  });
  return svg(880, 322, 'A guide to which statistical test fits which kind of comparison', s);
};

/* ---------- 5. Take it away, put it back (rescue) ---------- */
DIAGRAMS.rescue = function () {
  const { t, box, svg } = IMM;
  let s = '';
  const base = 250, k = 2;
  s += `<line x1="50" y1="${base}" x2="400" y2="${base}" stroke="${IMM.G}" stroke-width="2"/><line x1="50" y1="40" x2="50" y2="${base}" stroke="${IMM.G}" stroke-width="2"/>`;
  s += `<text transform="translate(26 150) rotate(-90)" text-anchor="middle" font-size="12" class="dg-muted">growth (% of control)</text>`;
  s += `<rect x="75" y="${base - 200}" width="70" height="200" rx="5" fill="#3b74ad"/>` + t(110, base - 208, '100%', { size: 12.5, weight: 700 });
  s += `<rect x="170" y="${base - 70}" width="70" height="70" rx="5" fill="#d64545"/>` + t(205, base - 78, '35%', { size: 12.5, weight: 700 });
  s += `<rect x="265" width="70" rx="5" fill="#2f9e5a"><animate attributeName="y" values="${base - 70};${base - 70};${base - 184};${base - 184};${base - 70}" keyTimes="0;0.15;0.55;0.9;1" dur="5s" repeatCount="indefinite"/><animate attributeName="height" values="70;70;184;184;70" keyTimes="0;0.15;0.55;0.9;1" dur="5s" repeatCount="indefinite"/></rect>`;
  s += t(110, base + 20, 'Control', { size: 12, weight: 600 });
  s += t(205, base + 20, ['Gene X', 'knocked down'], { size: 12, weight: 600, lh: 15 });
  s += t(300, base + 20, ['KD + X', 'put back'], { size: 12, weight: 600, lh: 15 });
  const rows = [
    ['1 · TAKE IT AWAY', 'Knock down gene X: growth falls.', '#d64545', '#fde8e8'],
    ['2 · PUT IT BACK', 'Re-express an siRNA-resistant copy of X: growth returns (green bar rises).', '#2f9e5a', '#eaf7ef'],
    ['WHY BOTH?', 'It proves the effect is truly gene X, not an accidental off-target hit of your siRNA.', '#c98a1f', '#fff6e8']
  ];
  rows.forEach(([a, b, k2, f], i) => {
    const y = 36 + i * 80;
    s += box(440, y, 430, 68, f, k2);
    s += t(456, y + 24, a, { size: 13, weight: 800, anchor: 'start', fill: k2, cls: 'x' });
    const w = b.split(' '), ln = []; let cur = '';
    w.forEach(x => { if ((cur + ' ' + x).trim().length > 58) { ln.push(cur); cur = x; } else cur = (cur + ' ' + x).trim(); });
    ln.push(cur);
    s += t(456, y + 44, ln, { size: 11.5, lh: 14, anchor: 'start' });
  });
  return svg(880, 316, 'A rescue experiment: knock a gene down, then put it back', s);
};
