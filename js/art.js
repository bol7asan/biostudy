'use strict';
/* Topic artwork: one line drawing per topic, coloured by the topic's --accent (currentColor).
   Add ART['topic-id'] for a new topic, or it falls back to a plain cell pattern. */
const ART = (() => {
  const W = 360, H = 150;
  const f = n => n.toFixed(1);
  const wrap = s => `<svg class="art" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${s}</svg>`;
  const c = (x, y, r, o = {}) => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}"${o.fill ? ` fill="currentColor" fill-opacity="${o.fill}"` : ''}${o.op ? ` opacity="${o.op}"` : ''}${o.bare ? ' stroke="none"' : ''}/>`;
  const l = (x1, y1, x2, y2, op) => `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}"${op ? ` opacity="${op}"` : ''}/>`;
  const p = (d, o = {}) => `<path d="${d}"${o.fill ? ` fill="currentColor" fill-opacity="${o.fill}"` : ''}${o.op ? ` opacity="${o.op}"` : ''}${o.w ? ` stroke-width="${o.w}"` : ''}/>`;
  /* a gland: ring of cells around an open lumen */
  const gland = (x, y, R, n, r, gone = []) => {
    let s = c(x, y, R - r - 3, { op: .5 });
    for (let k = 0; k < n; k++) { if (gone.includes(k)) continue; const a = k / n * 6.283; s += c(x + Math.cos(a) * R, y + Math.sin(a) * R, r, { fill: .16 }) + c(x + Math.cos(a) * R, y + Math.sin(a) * R, r * .3, { fill: .8, bare: 1 }); }
    return s;
  };
  const antibody = (x, y, s, rot) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${p('M-3,22 L-3,2 L-16,-12 M3,22 L3,2 L16,-12', { w: 3 })}${p('M-9,-15 L-20,-4 M9,-15 L20,-4', { w: 3 })}</g>`;

  const art = {
    'prostate-cancer': () => wrap(
      gland(78, 72, 42, 13, 9) + gland(186, 52, 30, 10, 8) + gland(176, 134, 24, 8, 8) +
      gland(266, 92, 32, 11, 8, [0, 1, 10]) +
      [[304, 84, 9], [318, 102, 11], [300, 110, 7], [334, 78, 8], [342, 116, 9], [322, 128, 7]].map(([x, y, r]) => c(x, y, r, { fill: .4 })).join('')),

    /* all-trans retinoic acid: ring, polyene chain, acid group */
    raldh: () => {
      const cx = 62, cy = 84, R = 25, hex = [];
      for (let k = 0; k < 6; k++) { const a = (60 * k - 30) * Math.PI / 180; hex.push([cx + Math.cos(a) * R, cy + Math.sin(a) * R]); }
      let s = p('M' + hex.map(q => q.map(f).join(',')).join('L') + 'Z', { fill: .12 });
      s += l(hex[0][0] - 4, hex[0][1] + 3, hex[1][0] - 4, hex[1][1] - 3);
      s += l(hex[1][0], hex[1][1], hex[1][0] + 13, hex[1][1] + 14) + l(hex[5][0], hex[5][1], hex[5][0] - 9, hex[5][1] - 17) + l(hex[5][0], hex[5][1], hex[5][0] + 11, hex[5][1] - 16);
      const pts = [hex[0]]; for (let k = 1; k <= 9; k++) pts.push([hex[0][0] + k * 23, hex[0][1] + (k % 2 ? -13 : 0)]);
      for (let k = 0; k < 9; k++) { const [a, b] = [pts[k], pts[k + 1]]; s += l(...a, ...b); if (k % 2) s += l(a[0] + 4, a[1] + 6, b[0] + 1, b[1] + 7); }
      s += l(...pts[3], pts[3][0], pts[3][1] - 22) + l(...pts[7], pts[7][0], pts[7][1] - 22);
      const e = pts[9]; s += l(...e, e[0], e[1] - 21) + l(e[0] + 5, e[1] - 2, e[0] + 5, e[1] - 21) + l(...e, e[0] + 20, e[1] + 12);
      s += c(e[0] + 2, e[1] - 31, 8, { fill: .4 }) + c(e[0] + 28, e[1] + 17, 8, { fill: .4 });
      return wrap(s);
    },

    immunology: () => {
      let s = c(108, 78, 40, { fill: .12 }) + c(108, 78, 18, { fill: .4 });
      for (let k = 0; k < 10; k++) { const a = k / 10 * 6.283 + .2, x = 108 + Math.cos(a) * 40, y = 78 + Math.sin(a) * 40, ux = Math.cos(a), uy = Math.sin(a); s += p(`M${f(x)},${f(y)} L${f(x + ux * 9)},${f(y + uy * 9)} M${f(x + ux * 9 - uy * 6 + ux * 6)},${f(y + uy * 9 + ux * 6 + uy * 6)} L${f(x + ux * 9)},${f(y + uy * 9)} L${f(x + ux * 9 + uy * 6 + ux * 6)},${f(y + uy * 9 - ux * 6 + uy * 6)}`); }
      let d = ''; for (let k = 0; k < 16; k++) { const a = k / 16 * 6.283, r = k % 2 ? 24 : 46; d += `${k ? 'L' : 'M'}${f(248 + Math.cos(a) * r)},${f(76 + Math.sin(a) * r)}`; }
      s += p(d + 'Z', { fill: .12 }) + c(248, 76, 12, { fill: .4 });
      s += [[178, 26, 9], [186, 122, 12], [322, 30, 11], [328, 122, 8], [30, 26, 10], [28, 128, 7]].map(([x, y, r]) => c(x, y, r, { fill: .16 }) + c(x, y, r * .35, { fill: .8, bare: 1 })).join('');
      return wrap(s);
    },

    immunotherapy: () => {
      let d = ''; for (let k = 0; k <= 40; k++) { const a = k / 40 * 6.283, r = 48 + 5 * Math.sin(a * 5) + 4 * Math.cos(a * 3); d += `${k ? 'L' : 'M'}${f(270 + Math.cos(a) * r)},${f(78 + Math.sin(a) * r)}`; }
      let s = c(92, 78, 42, { fill: .12 }) + c(92, 78, 19, { fill: .4 }) + p(d + 'Z', { fill: .2 }) + c(280, 72, 17, { fill: .4 }) + c(262, 96, 8, { fill: .4 });
      s += p('M134,58 L152,58 M134,98 L152,98 M210,58 L222,58 M210,98 L222,98', { w: 3 });
      return wrap(s + antibody(176, 50, .95, -90) + antibody(182, 106, .95, 90));
    },

    /* a dilution series across a plate */
    wetlab: () => {
      let s = `<rect x="36" y="22" width="288" height="106" rx="12" fill="currentColor" fill-opacity=".06"/>`;
      for (let r = 0; r < 5; r++) for (let k = 0; k < 12; k++) { const v = Math.max(.04, 1 / (1 + Math.exp((k - 3.2 - r * 1.3) / 1.1))); s += c(57 + k * 22.4, 37 + r * 19, 7, { fill: f(v * 10) / 10 || .04 }); }
      return wrap(s);
    },

    /* contour lines and a descent path to the minimum */
    ml: () => {
      let s = '';
      for (let k = 1; k <= 7; k++) s += `<ellipse cx="${236 - k * 4}" cy="${84 - k * 1.5}" rx="${k * 27}" ry="${k * 14}" transform="rotate(-9 236 84)" fill="currentColor" fill-opacity=".045" opacity="${f(1.05 - k * .1)}"/>`;
      const q = [[34, 28], [74, 92], [112, 52], [146, 96], [176, 70], [202, 91], [221, 80], [236, 84]];
      s += p('M' + q.map(v => v.join(',')).join('L'), { w: 3 }) + q.map(([x, y], k) => c(x, y, k === 7 ? 8 : 4.5, { fill: 1 })).join('');
      return wrap(s);
    },

    /* beads on a string, reeled through a ring */
    chromatin: () => {
      const pts = []; for (let k = 0; k <= 9; k++) pts.push([6 + k * 18.2, 112 + Math.sin(k * .9) * 5]);
      for (let k = 1; k < 17; k++) { const a = Math.PI * (.5 + .13) + k / 17 * (6.283 - .82); pts.push([180 + Math.cos(a) * 62, 68 + Math.sin(a) * 40]); }
      for (let k = 0; k <= 9; k++) pts.push([190 + k * 18.2, 112 + Math.sin(k * .9 + 2) * 5]);
      let s = p('M' + pts.map(v => v.map(f).join(',')).join('L'));
      s += pts.map(([x, y], k) => (k > 7 && k < 11) || (k > 24 && k < 28) ? '' : c(x, y, 6.5, { fill: .35 })).join('');
      return wrap(s + `<ellipse cx="180" cy="111" rx="25" ry="13" stroke-width="5"/>`);
    }
  };
  const fallback = () => wrap([[60, 50, 24], [130, 100, 30], [210, 54, 26], [290, 98, 32], [330, 34, 14]].map(([x, y, r]) => c(x, y, r, { fill: .14 }) + c(x, y, r * .4, { fill: .4 })).join(''));
  return id => (art[id] || fallback)();
})();
