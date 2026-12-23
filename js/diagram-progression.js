'use strict';
/* Prostate cancer progression: how CRPC keeps AR switched on (animated). Uses IMM helpers. */
DIAGRAMS.crpcEscape = function () {
  const { t, box, svg } = IMM;
  let s = '';
  /* source of androgen */
  s += box(20, 160, 130, 70, '#eef4ff', '#3b74ad');
  s += t(85, 190, 'Testis +', { size: 13, weight: 700 }) + t(85, 208, 'adrenal', { size: 13, weight: 700 });
  s += t(85, 150, 'testosterone', { size: 12, italic: true, fill: '#3b74ad', cls: 'x' });
  /* ADT barrier */
  s += box(222, 135, 16, 120, '#d64545', '#a82b2b', 4);
  s += t(230, 125, 'ADT / AR drugs', { size: 12, weight: 800, fill: '#b02a2a', cls: 'x' });
  s += t(230, 276, ['cut the supply', 'or block the AR'], { size: 11.5, fill: '#b02a2a', cls: 'x' });
  s += `<line x1="150" y1="195" x2="215" y2="195" stroke="${IMM.G}" stroke-width="2" stroke-dasharray="5 4"/>`;
  s += `<line x1="240" y1="195" x2="330" y2="195" stroke="${IMM.G}" stroke-width="1.5" stroke-dasharray="2 5"/>`;
  [0, 0.7, 1.4].forEach(d => {
    s += `<circle cy="195" r="5" fill="#3b74ad"><animate attributeName="cx" values="155;214" dur="2.1s" begin="${d}s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;1;0" keyTimes="0;0.8;1" dur="2.1s" begin="${d}s" repeatCount="indefinite"/></circle>`;
  });
  /* the tumour cell */
  s += box(330, 90, 230, 210, '#fff6e8', '#d9a13b', 24);
  s += t(445, 118, 'TUMOUR CELL', { size: 13, weight: 800, fill: '#8a5a00', cls: 'x' });
  s += `<circle cx="445" cy="178" r="34" fill="#dbeafe" stroke="#3b74ad" stroke-width="2.4"/>`;
  s += t(445, 184, 'AR', { size: 20, weight: 800, fill: '#1d4f82', cls: 'x' });
  s += `<rect x="372" y="236" width="146" height="40" rx="10" fill="#dcf3e5" stroke="#2f9e5a" stroke-width="1.6"/>`;
  s += t(445, 253, 'growth genes', { size: 12, weight: 700, fill: '#1f7a45', cls: 'x' }) + t(445, 268, 'STILL ON', { size: 12, weight: 800, fill: '#1f7a45', cls: 'x' });
  s += `<line x1="445" y1="214" x2="445" y2="234" stroke="#2f9e5a" stroke-width="2.4"/>`;
  /* five escape routes */
  const routes = [
    ['1 · MORE AR', 'gene amplified: hears a whisper'],
    ['2 · MUTANT AR', 'reshaped, other steroids fit'],
    ['3 · MINI AR', 'AR-V7: always on, no drug site'],
    ['4 · MAKE androgen', 'tumour builds its own supply'],
    ['5 · MISS AR', 'GR or other paths take over']
  ];
  const ys = [118, 150, 182, 214, 246];
  routes.forEach(([a, b], i) => {
    const y = 28 + i * 66;
    s += box(640, y, 230, 54, '#fff6e8', '#d9a13b', 12);
    s += t(654, y + 22, a, { size: 13, weight: 800, anchor: 'start', fill: '#8a5a00', cls: 'x' });
    s += t(654, y + 40, b, { size: 11, anchor: 'start' });
    const x2 = 564, y2 = ys[i] + 22;
    s += `<line x1="640" y1="${y + 27}" x2="${x2}" y2="${y2}" stroke="#d9a13b" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#im-ar)"/>`;
    s += `<circle r="5" fill="#e0752d"><animateMotion dur="2.4s" begin="${i * 0.45}s" repeatCount="indefinite" path="M640,${y + 27} L${x2},${y2}"/></circle>`;
  });
  s += t(440, 356, 'Castration-resistant is not AR-independent: the tumour finds a way to keep AR on.', { size: 12.5, weight: 700, fill: '#8a5a00', cls: 'x' });
  return svg(880, 376, 'Five ways castration-resistant prostate cancer keeps androgen receptor signalling on', s);
};
