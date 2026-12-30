'use strict';
/* Prostate cancer drugs. Uses IMM helpers from js/diagram-immuno.js. */

/* ---------- 1. Five ways to attack ---------- */
DIAGRAMS.fiveWays = function () {
  const { t, box, svg } = IMM;
  const P = [
    [20, 40, '1 · STARVE', 'cut off the hormone', '#fff1d6', '#d9a13b', '#8a5a00', 'M250,82 L345,150'],
    [20, 250, '2 · JAM', 'block or destroy AR', '#dbeafe', '#3b74ad', '#1d4f82', 'M250,292 L345,250'],
    [325, 330, '3 · CRACK', 'hit what is already broken', '#ffe3e3', '#d64545', '#b42318', 'M440,328 L440,286'],
    [630, 250, '4 · DELIVER', 'post poison to its address', '#dcf5e6', '#2f9e5a', '#17603a', 'M630,292 L535,250'],
    [630, 40, '5 · RECRUIT', 'bring in T cells', '#efe3ff', '#8b5cf6', '#5b21b6', 'M630,82 L535,150']
  ];
  let s = `<circle cx="440" cy="195" r="92" fill="#f3d9d9" stroke="#c2255c" stroke-width="3"/><circle cx="440" cy="205" r="42" fill="#c2255c" opacity=".22"/>`;
  s += t(440, 150, 'TUMOUR CELL', { size: 14, weight: 800, fill: '#8f1d46', cls: 'x' }) + t(440, 212, 'AR', { size: 22, weight: 800, fill: '#8f1d46', cls: 'x' });
  P.forEach(([x, y, a, b, bg, st, fg, path], i) => {
    s += box(x, y, 230, 84, bg, st, 14) + t(x + 115, y + 37, a, { size: 19, weight: 800, fill: fg, cls: 'x' }) + t(x + 115, y + 62, b, { size: 15, fill: fg, cls: 'x' });
    s += `<path d="${path}" stroke="${st}" stroke-width="3" fill="none" stroke-dasharray="5 5"/><circle r="7" fill="${st}"><animateMotion dur="2.4s" begin="-${i * .4}s" repeatCount="indefinite" path="${path}"/></circle>`;
  });
  return svg(880, 430, 'Five ways to attack a prostate tumour cell: starve, jam, crack, deliver, recruit', s);
};

/* ---------- 2. Block AR, or destroy it ---------- */
DIAGRAMS.jamOrShred = function () {
  const { t, box, svg } = IMM;
  const D = '7s';
  const ar = (x, y) => `<path d="M${x - 52},${y - 40} h104 v80 h-34 a18,18 0 0 0 -36,0 h-34 z" fill="#dbeafe" stroke="#3b74ad" stroke-width="3"/>` + t(x, y - 4, 'AR', { size: 22, weight: 800, fill: '#1d4f82', cls: 'x' });
  let s = box(10, 10, 420, 350, '#f6f8fb', '#c9d0da', 14) + box(450, 10, 420, 350, '#f6f8fb', '#c9d0da', 14);
  const head = (x, a, b) => t(x, 46, a, { size: 20, weight: 800, fill: '#1d2330', cls: 'x' }) + t(x, 70, b, { size: 15, fill: '#5b6577', cls: 'x' });
  s += head(220, 'BLOCKER', 'enzalutamide') + head(660, 'DEGRADER', 'BMS-986365');
  /* blocker: a plug sits in the slot */
  s += ar(220, 150);
  s += `<g>${`<circle cx="220" cy="190" r="16" fill="#111827"/>`}<animateTransform attributeName="transform" type="translate" values="0 80;0 0;0 0;0 80" keyTimes="0;.25;.9;1" dur="${D}" repeatCount="indefinite"/></g>`;
  s += t(220, 300, 'The drug sits in the slot.', { size: 16, fill: '#1d2330', cls: 'x' }) + t(220, 326, 'AR is quiet, but still there.', { size: 16, weight: 800, fill: '#1d4f82', cls: 'x' });
  /* degrader: two-ended, AR fades away */
  s += `<g>${ar(590, 150)}<animate attributeName="opacity" values="1;1;1;0;0;1" keyTimes="0;.3;.5;.7;.94;1" dur="${D}" repeatCount="indefinite"/></g>`;
  s += box(712, 116, 120, 72, '#ffe3e3', '#d64545', 12) + t(772, 147, 'cell\'s own', { size: 15, weight: 700, fill: '#b42318', cls: 'x' }) + t(772, 168, 'shredder', { size: 15, weight: 700, fill: '#b42318', cls: 'x' });
  s += `<g><circle cx="590" cy="190" r="16" fill="#111827"/><path d="M590,190 C620,240 730,240 762,192" fill="none" stroke="#111827" stroke-width="6" stroke-linecap="round"/><animate attributeName="opacity" values="0;0;1;1;1;0" keyTimes="0;.12;.25;.5;.94;1" dur="${D}" repeatCount="indefinite"/></g>`;
  s += t(660, 300, 'A two-ended hook drags AR to the shredder.', { size: 16, fill: '#1d2330', cls: 'x' }) + t(660, 326, 'AR is gone.', { size: 16, weight: 800, fill: '#b42318', cls: 'x' });
  return svg(880, 372, 'A blocker sits in AR. A degrader hooks AR to the cell\'s shredder and AR is destroyed', s);
};

/* ---------- 3. Test first, then choose ---------- */
DIAGRAMS.weakSpots = function () {
  const { t, box, arrow, svg } = IMM;
  const R = [
    ['BRCA2 lost', 'DNA repair is broken', 'PARP inhibitor', 'breaks the backup repair', '#d64545', '#ffe3e3', '#b42318'],
    ['PTEN lost', 'growth brake is off', 'AKT inhibitor', 'cuts the growth signal below it', '#d9a13b', '#fff1d6', '#8a5a00']
  ];
  let s = t(140, 34, 'THE TEST FINDS', { size: 15, weight: 800, cls: 'dg-muted' }) + t(660, 34, 'SO YOU GIVE', { size: 15, weight: 800, cls: 'dg-muted' });
  R.forEach(([a, b, c, d, st, bg, fg], i) => {
    const y = 54 + i * 116;
    s += box(10, y, 270, 90, bg, st) + t(145, y + 39, a, { size: 20, weight: 800, fill: fg, cls: 'x' }) + t(145, y + 66, b, { size: 16, fill: fg, cls: 'x' });
    s += arrow(296, y + 45, 484, y + 45, { w: 3 }) + `<circle r="7" fill="${st}"><animateMotion dur="2.6s" begin="-${i * .5}s" repeatCount="indefinite" path="M296,${y + 45} L476,${y + 45}"/></circle>`;
    s += box(500, y, 330, 90, '#dcf5e6', '#2f9e5a') + t(665, y + 39, c, { size: 20, weight: 800, fill: '#17603a', cls: 'x' }) + t(665, y + 66, d, { size: 16, fill: '#17603a', cls: 'x' });
  });
  return svg(840, 276, 'BRCA2 loss points to a PARP inhibitor. PTEN loss points to an AKT inhibitor', s);
};
