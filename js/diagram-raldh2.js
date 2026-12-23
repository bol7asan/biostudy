'use strict';
/* Tumour-derived RA steers monocyte fate */
DIAGRAMS.raldhImmune = function () {
  const G = '#7c8799';
  const t = (x, y, s, o = {}) => {
    const lines = Array.isArray(s) ? s : [s];
    const size = o.size || 13, lh = o.lh || size * 1.3;
    return `<text x="${x}" y="${y}" font-size="${size}" text-anchor="${o.anchor || 'middle'}" font-weight="${o.weight || 400}" class="${o.cls || 'dg-text'}"${o.fill ? ` fill="${o.fill}"` : ''}>${lines.map((l, i) => `<tspan x="${x}" dy="${i ? lh : 0}">${l}</tspan>`).join('')}</text>`;
  };
  const box = (x, y, w, h, fill, stroke) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${fill}" stroke="${stroke}" stroke-width="1.6"/>`;
  const arr = (x1, y1, x2, y2, c) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c || G}" stroke-width="2" marker-end="url(#ri-arrow)"/>`;
  let s = `<defs><marker id="ri-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${G}"/></marker></defs>`;
  /* tumour cell */
  s += box(20, 120, 210, 90, '#ffe3e3', '#e05252') + t(125, 148, 'Tumour cell', { weight: 700, size: 15, fill: '#b42318', cls: 'x' });
  s += t(125, 170, 'RALDH makes retinoic acid', { size: 12, fill: '#b42318', cls: 'x' }) + t(125, 190, '(RALDH1 in HCC)', { size: 12, fill: '#b42318', cls: 'x' });
  s += t(125, 100, 'tumour microenvironment signals', { size: 11.5, cls: 'dg-muted' }) + arr(125, 106, 125, 118);
  /* RA arrow */
  s += arr(232, 165, 330, 165) + t(281, 150, 'RA', { weight: 700, size: 14, fill: '#1d4f82', cls: 'x' });
  /* monocyte */
  s += box(332, 125, 140, 80, '#e3f1ff', '#4a7fb5') + t(402, 160, 'Monocyte', { weight: 700, size: 15, fill: '#1d4f82', cls: 'x' }) + t(402, 182, 'in the tumour', { size: 12, fill: '#1d4f82', cls: 'x' });
  /* split */
  s += arr(474, 150, 600, 80, '#d64545') + arr(474, 180, 600, 250, '#2f9e5a');
  s += box(602, 40, 240, 80, '#fde2e2', '#d64545') + t(722, 70, 'Tumour-associated macrophage', { weight: 700, size: 13.5, fill: '#b42318', cls: 'x' }) + t(722, 92, 'immune suppression', { size: 12, fill: '#b42318', cls: 'x' }) + t(722, 108, 'favours tumour growth', { size: 12, fill: '#b42318', cls: 'x' });
  s += box(602, 210, 240, 80, '#d8f5e0', '#2f9e5a') + t(722, 240, 'Dendritic cell (stimulatory)', { weight: 700, size: 13.5, fill: '#1b6b3a', cls: 'x' }) + t(722, 262, 'activates T cells', { size: 12, fill: '#1b6b3a', cls: 'x' }) + t(722, 278, 'anti-tumour immunity', { size: 12, fill: '#1b6b3a', cls: 'x' });
  s += t(540, 60, 'RA ON', { size: 12.5, weight: 700, fill: '#b42318', cls: 'x' }) + t(540, 76, 'Irf4 suppressed', { size: 11.5, fill: '#b42318', cls: 'x' });
  s += t(540, 258, 'RA OFF', { size: 12.5, weight: 700, fill: '#1b6b3a', cls: 'x' }) + t(540, 274, 'Irf4 allows DCs', { size: 11.5, fill: '#1b6b3a', cls: 'x' });
  return `<svg class="dg" viewBox="0 0 870 310" role="img" aria-label="Tumour-derived retinoic acid pushes monocytes toward tumour-associated macrophages instead of dendritic cells" xmlns="http://www.w3.org/2000/svg" font-family="Inter, -apple-system, Segoe UI, Roboto, sans-serif">${s}</svg>`;
};
