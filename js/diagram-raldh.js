'use strict';
/* RALDH / retinoic acid synthesis and signalling pathway diagram */
DIAGRAMS.raldhPathway = function () {
  const G = '#7c8799';
  const t = (x, y, s, o = {}) => {
    const lines = Array.isArray(s) ? s : [s];
    const size = o.size || 13, lh = o.lh || size * 1.3;
    return `<text x="${x}" y="${y}" font-size="${size}" text-anchor="${o.anchor || 'middle'}" font-weight="${o.weight || 400}" class="${o.cls || 'dg-text'}"${o.fill ? ` fill="${o.fill}"` : ''}>${lines.map((l, i) => `<tspan x="${x}" dy="${i ? lh : 0}">${l}</tspan>`).join('')}</text>`;
  };
  const box = (x, y, w, h, fill, stroke) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${fill}" stroke="${stroke}" stroke-width="1.6"/>`;
  const arr = (x1, y1, x2, y2, dash) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${G}" stroke-width="1.8"${dash ? ' stroke-dasharray="5 4"' : ''} marker-end="url(#dg-arrow)"/>`;
  const defs = `<defs><marker id="dg-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${G}"/></marker></defs>`;
  let s = defs;
  /* top row: three molecules */
  s += box(20, 40, 150, 62, '#fff1d6', '#d9a13b') + t(95, 66, 'Retinol', { weight: 700, size: 15, fill: '#8a5a00', cls: 'x' }) + t(95, 86, '(vitamin A)', { size: 12, fill: '#8a5a00', cls: 'x' });
  s += box(300, 40, 150, 62, '#ffe3e3', '#e05252') + t(375, 66, 'Retinal', { weight: 700, size: 15, fill: '#b42318', cls: 'x' }) + t(375, 86, '(retinaldehyde)', { size: 12, fill: '#b42318', cls: 'x' });
  s += box(580, 40, 150, 62, '#e3f1ff', '#4a7fb5') + t(655, 66, 'Retinoic acid', { weight: 700, size: 15, fill: '#1d4f82', cls: 'x' }) + t(655, 86, '(atRA)', { size: 12, fill: '#1d4f82', cls: 'x' });
  /* arrows with enzyme labels */
  s += arr(172, 71, 298, 71) + t(235, 56, ['RDH10', 'ADHs'], { size: 12.5, lh: 14, weight: 700 }) + t(235, 98, 'step 1', { size: 11.5, cls: 'dg-muted' });
  s += arr(452, 71, 578, 71) + t(515, 56, ['RALDH', 'ALDH1A1/2/3'], { size: 12.5, lh: 14, weight: 700, fill: '#b42318', cls: 'x' }) + t(515, 98, 'step 2 (rate-limiting)', { size: 11.5, cls: 'dg-muted' });
  /* uptake note */
  s += t(95, 22, 'Diet → RBP4 in blood → STRA6', { size: 11, cls: 'dg-muted' });
  /* nucleus */
  s += `<rect x="330" y="160" width="520" height="150" rx="75" fill="none" stroke="${G}" stroke-width="1.6" stroke-dasharray="6 5"/>` + t(590, 188, 'Nucleus of the target cell', { size: 11, cls: 'dg-muted' });
  s += arr(655, 104, 655, 205);
  s += box(580, 205, 150, 38, '#efe3ff', '#8b5cf6') + t(655, 229, 'RAR / RXR dimer', { weight: 700, size: 13, fill: '#5b21b6', cls: 'x' });
  s += arr(580, 224, 520, 224);
  s += `<line x1="350" y1="262" x2="830" y2="262" stroke="${G}" stroke-width="2"/>`;
  s += box(430, 248, 90, 28, '#d8f5e0', '#2f9e5a') + t(475, 267, 'RARE', { weight: 700, size: 12, fill: '#1b6b3a', cls: 'x' });
  s += t(640, 296, 'target genes switched on (differentiation, homing, growth control)', { size: 11.5 });
  s += arr(475, 246, 475, 232);
  /* degradation: to the right of RA, outside the nucleus */
  s += box(770, 40, 100, 62, '#eceff4', '#9aa3b2') + t(820, 64, 'CYP26', { weight: 700, size: 14, fill: '#475467', cls: 'x' }) + t(820, 82, 'breaks RA down', { size: 11, fill: '#475467', cls: 'x' });
  s += arr(732, 71, 768, 71);
  s += t(820, 118, 'keeps signals local', { size: 11, cls: 'dg-muted' });
  return `<svg class="dg" viewBox="0 0 880 320" role="img" aria-label="Retinoic acid synthesis by RALDH and signalling through RAR/RXR" xmlns="http://www.w3.org/2000/svg" font-family="Inter, -apple-system, Segoe UI, Roboto, sans-serif">${s}</svg>`;
};
