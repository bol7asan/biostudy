'use strict';
/* Prostate cancer drugs. Uses IMM helpers from js/diagram-immuno.js. */

/* ---------- shared: AR drawn as a block with a slot at the bottom ---------- */
const drugAR = (x, y, slot) => {
  const g = slot === 'round' ? `h-34 a18,18 0 0 0 -36,0 h-34` : slot === 'square' ? `h-32 v-20 h-40 v20 h-32` : `h-104`;
  return `<path d="M${x - 52},${y - 40} h104 v80 ${g} z" fill="#dbeafe" stroke="#3b74ad" stroke-width="3"/>` + IMM.t(x, y - 6, 'AR', { size: 22, weight: 800, fill: '#1d4f82', cls: 'x' });
};

/* ---------- 1. The drug becomes a key ---------- */
DIAGRAMS.drugAsKey = function () {
  const { t, box, svg } = IMM;
  const plug = x => `<g><rect x="${x - 17}" y="172" width="34" height="34" rx="4" fill="#111827"/><animateTransform attributeName="transform" type="translate" values="0 74;0 0;0 0;0 74" keyTimes="0;.25;.9;1" dur="6s" repeatCount="indefinite"/></g>`;
  const lamp = (x, on) => `<circle cx="${x}" cy="82" r="13" fill="${on ? '#f5b301' : '#8b95a5'}">${on ? '<animate attributeName="opacity" values=".2;.2;1;1;.2" keyTimes="0;.25;.3;.9;1" dur="6s" repeatCount="indefinite"/>' : ''}</circle>`;
  let s = '';
  [[185, 'NORMAL AR', false, 'Flutamide blocks the slot.', 'Growth is OFF', '#1d4f82'], [545, 'MUTANT AR', true, 'Flutamide now fits like a key.', 'Growth is ON', '#b42318']].forEach(([x, h, on, a, b, c]) => {
    s += box(x - 172, 10, 344, 330, '#f6f8fb', '#c9d0da', 14) + t(x, 46, h, { size: 20, weight: 800, fill: '#1d2330', cls: 'x' }) + lamp(x, on) + drugAR(x, 150, on ? 'square' : 'round') + plug(x);
    s += t(x, 296, a, { size: 17, fill: '#1d2330', cls: 'x' }) + t(x, 322, b, { size: 18, weight: 800, fill: c, cls: 'x' });
  });
  return svg(730, 350, 'Flutamide blocks normal AR, but in a mutant AR the same drug fits and switches growth on', s);
};

/* ---------- 2. AR-V7 has no slot ---------- */
DIAGRAMS.noSlot = function () {
  const { t, box, svg } = IMM;
  const dna = x => `<rect x="${x - 120}" y="106" width="240" height="12" rx="6" fill="#2f9e5a"/>`;
  let s = '';
  [[185, 'FULL AR', 'Enzalutamide has a slot to sit in.', 'AR is quiet', '#1d4f82'], [545, 'AR-V7', 'No slot. The drug has no place to sit.', 'AR-V7 is always on', '#b42318']].forEach(([x, h, a, b, c], i) => {
    s += box(x - 172, 10, 344, 330, '#f6f8fb', '#c9d0da', 14) + t(x, 46, h, { size: 20, weight: 800, fill: '#1d2330', cls: 'x' });
    s += box(x - 52, 90, 104, 56, '#dbeafe', '#3b74ad', 6) + t(x, 125, 'engine', { size: 17, weight: 700, fill: '#1d4f82', cls: 'x' });
    if (!i) s += `<path d="M${x - 52},146 h104 v54 h-34 a18,18 0 0 0 -36,0 h-34 z" fill="#fff1d6" stroke="#d9a13b" stroke-width="3"/>` + t(x, 172, 'slot', { size: 17, weight: 700, fill: '#8a5a00', cls: 'x' });
    else s += `<path d="M${x - 52},152 h104 v48 h-104 z" fill="none" stroke="#b42318" stroke-width="2" stroke-dasharray="6 5"/>` + t(x, 182, 'missing', { size: 17, weight: 700, fill: '#b42318', cls: 'x' }) + `<circle cx="${x + 78}" cy="110" r="13" fill="#f5b301"><animate attributeName="opacity" values="1;.35;1" dur="1.6s" repeatCount="indefinite"/></circle>`;
    s += `<circle cx="${x}" cy="200" r="16" fill="#111827"><animateTransform attributeName="transform" type="translate" values="${i ? '0 56;0 24;70 56;0 56' : '0 56;0 0;0 0;0 56'}" keyTimes="0;.25;${i ? '.5' : '.9'};1" dur="6s" repeatCount="indefinite"/></circle>`;
    s += t(x, 300, a, { size: 17, fill: '#1d2330', cls: 'x' }) + t(x, 325, b, { size: 18, weight: 800, fill: c, cls: 'x' });
  });
  return svg(730, 350, 'Enzalutamide sits in the slot of full-length AR. AR-V7 is missing that slot and stays on', s);
};

/* ---------- 3. Block AR, or destroy it ---------- */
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

/* ---------- 4. AR and AKT: press one and the other rises ---------- */
DIAGRAMS.seesaw = function () {
  const { t, box, svg } = IMM;
  const base = 230, D = '5s';
  const bar = (x, name, to, fill) => {
    const h0 = 80, y0 = base - h0;
    return `<rect x="${x - 34}" y="${base - to}" width="68" height="${to}" rx="6" fill="${fill}"><animate attributeName="height" values="${h0};${h0};${to};${to};${h0}" keyTimes="0;.15;.45;.92;1" dur="${D}" repeatCount="indefinite"/><animate attributeName="y" values="${y0};${y0};${base - to};${base - to};${y0}" keyTimes="0;.15;.45;.92;1" dur="${D}" repeatCount="indefinite"/></rect>` + t(x, base + 24, name, { size: 17, weight: 800, fill: '#1d2330', cls: 'x' });
  };
  let s = '';
  [['Block AR only', 26, 140, 'AKT takes over', '#b42318'], ['Block AKT only', 140, 26, 'AR takes over', '#b42318'], ['Block both', 26, 26, 'The tumour shrinks', '#17603a']].forEach(([h, a, k, say, c], i) => {
    const x = 10 + i * 244;
    s += box(x, 10, 232, 310, '#f6f8fb', '#c9d0da', 14) + t(x + 116, 46, h, { size: 18, weight: 800, fill: '#1d2330', cls: 'x' }) + bar(x + 68, 'AR', a, '#3b74ad') + bar(x + 164, 'AKT', k, '#d9a13b') + t(x + 116, 300, say, { size: 17, weight: 800, fill: c, cls: 'x' });
  });
  return svg(740, 330, 'With PTEN lost, blocking AR raises AKT and blocking AKT raises AR. Blocking both lowers both', s);
};
