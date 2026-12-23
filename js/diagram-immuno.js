'use strict';
/* Immunology diagrams, part 1: shared helpers + static schematics */
const IMM = (() => {
  const G = '#7c8799';
  const t = (x, y, s, o = {}) => {
    const lines = Array.isArray(s) ? s : [s];
    const size = o.size || 13, lh = o.lh || size * 1.32;
    return `<text x="${x}" y="${y}" font-size="${size}" text-anchor="${o.anchor || 'middle'}" font-weight="${o.weight || 400}" class="${o.cls || 'dg-text'}"${o.fill ? ` fill="${o.fill}"` : ''}${o.italic ? ' font-style="italic"' : ''}>${lines.map((l, i) => `<tspan x="${x}" dy="${i ? lh : 0}">${l}</tspan>`).join('')}</text>`;
  };
  const box = (x, y, w, h, fill, stroke, r) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r === undefined ? 12 : r}" fill="${fill}" stroke="${stroke || 'none'}" stroke-width="1.6"/>`;
  const arrow = (x1, y1, x2, y2, o = {}) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.color || G}" stroke-width="${o.w || 2}"${o.dash ? ' stroke-dasharray="5 4"' : ''} marker-end="url(#im-ar${o.color === '#d64545' ? '-r' : o.color === '#2f9e5a' ? '-g' : ''})"/>`;
  /* a generic round cell with a nucleus */
  const cell = (cx, cy, r, fill, stroke, nuc) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>` +
    (nuc === false ? '' : `<circle cx="${cx}" cy="${cy}" r="${r * 0.42}" fill="${stroke}" opacity="0.4"/>`);
  /* macrophage: blobby cell with pseudopods */
  const macro = (cx, cy, r, fill, stroke) => {
    let p = '';
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2, rr = r * (i % 2 ? 1.28 : 1.02);
      p += `${i ? 'L' : 'M'}${(cx + Math.cos(a) * rr).toFixed(1)},${(cy + Math.sin(a) * rr).toFixed(1)}`;
    }
    return `<path d="${p}Z" fill="${fill}" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/>` +
      `<circle cx="${cx}" cy="${cy}" r="${r * 0.4}" fill="${stroke}" opacity="0.4"/>`;
  };
  /* dendritic cell: star-shaped with long dendrites */
  const dend = (cx, cy, r, fill, stroke) => {
    let s = '';
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.3;
      s += `<line x1="${cx}" y1="${cy}" x2="${(cx + Math.cos(a) * r * 1.95).toFixed(1)}" y2="${(cy + Math.sin(a) * r * 1.95).toFixed(1)}" stroke="${stroke}" stroke-width="2.4" stroke-linecap="round"/>`;
    }
    return s + `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="${r * 0.4}" fill="${stroke}" opacity="0.4"/>`;
  };
  /* neutrophil: multilobed nucleus */
  const neut = (cx, cy, r, fill, stroke) =>
    `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>` +
    [[-0.45, -0.3], [0.45, -0.3], [0, 0.5]].map(([dx, dy]) =>
      `<circle cx="${cx + dx * r}" cy="${cy + dy * r}" r="${r * 0.3}" fill="${stroke}" opacity="0.45"/>`).join('');
  const DEFS = `<defs>
    <marker id="im-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${G}"/></marker>
    <marker id="im-ar-r" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#d64545"/></marker>
    <marker id="im-ar-g" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#2f9e5a"/></marker>
  </defs>`;
  const svg = (w, h, label, inner, style) =>
    `<svg class="dg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" font-family="Inter, -apple-system, Segoe UI, Roboto, sans-serif">${DEFS}${style ? `<style>${style}</style>` : ''}${inner}</svg>`;
  return { G, t, box, arrow, cell, macro, dend, neut, svg };
})();

/* ---------- 1. Two arms of immunity ---------- */
DIAGRAMS.twoArms = function () {
  const { t, box, cell, macro, dend, neut, svg } = IMM;
  let s = '';
  /* innate panel */
  s += box(20, 20, 400, 330, '#fff6e8', '#d9a13b');
  s += t(220, 52, 'INNATE', { weight: 800, size: 20, fill: '#8a5a00', cls: 'x' });
  s += t(220, 74, 'the guards at the gate', { size: 13, italic: true, fill: '#8a5a00', cls: 'x' });
  s += neut(90, 130, 26, '#ffe8c2', '#c98a1f') + t(90, 178, 'Neutrophil', { size: 12, weight: 600 });
  s += cell(220, 130, 24, '#ffe8c2', '#c98a1f') + t(220, 178, 'Monocyte', { size: 12, weight: 600 });
  s += macro(350, 130, 22, '#ffe8c2', '#c98a1f') + t(350, 178, 'Macrophage', { size: 12, weight: 600 });
  s += dend(130, 235, 20, '#ffe8c2', '#c98a1f') + t(130, 288, 'Dendritic cell', { size: 12, weight: 600 });
  s += cell(300, 235, 24, '#ffe8c2', '#c98a1f') + t(300, 288, 'NK cell', { size: 12, weight: 600 });
  s += t(220, 320, 'Fast · broad patterns · no memory', { size: 13, weight: 700, fill: '#8a5a00', cls: 'x' });
  /* adaptive panel */
  s += box(460, 20, 400, 330, '#eef4ff', '#4a7fb5');
  s += t(660, 52, 'ADAPTIVE', { weight: 800, size: 20, fill: '#1d4f82', cls: 'x' });
  s += t(660, 74, 'the trained snipers', { size: 13, italic: true, fill: '#1d4f82', cls: 'x' });
  s += cell(560, 130, 24, '#dbeafe', '#3b74ad') + t(560, 178, 'CD4⁺ helper', { size: 12, weight: 600 });
  s += cell(680, 130, 24, '#dbeafe', '#3b74ad') + t(680, 178, 'CD8⁺ killer', { size: 12, weight: 600 });
  s += cell(790, 130, 24, '#dbeafe', '#3b74ad') + t(790, 178, 'B cell', { size: 12, weight: 600 });
  s += `<g>${cell(620, 240, 26, '#dbeafe', '#3b74ad')}</g>` + t(620, 292, 'Memory cell', { size: 12, weight: 600 });
  s += t(735, 232, 'remembers for', { size: 12, cls: 'dg-muted' }) + t(735, 248, 'years', { size: 12, cls: 'dg-muted' });
  s += t(660, 320, 'Slower · exact antigen · remembers', { size: 13, weight: 700, fill: '#1d4f82', cls: 'x' });
  /* the bridge */
  s += `<path d="M150,352 C200,424 300,432 352,432" fill="none" stroke="#8b5cf6" stroke-width="3" stroke-dasharray="7 5"/>`;
  s += `<path d="M528,432 C600,432 680,424 730,354" fill="none" stroke="#8b5cf6" stroke-width="3" stroke-dasharray="7 5" marker-end="url(#im-ar)"/>`;
  s += box(352, 412, 176, 40, '#efe3ff', '#8b5cf6', 20) + t(440, 437, 'DCs are the bridge', { weight: 700, size: 14, fill: '#5b21b6', cls: 'x' });
  return svg(880, 466, 'Innate versus adaptive immunity', s);
};

/* ---------- 2. Blood cell family tree ---------- */
DIAGRAMS.bloodTree = function () {
  const { t, box, cell, macro, dend, neut, svg, G } = IMM;
  const link = (x1, y1, x2, y2) => `<path d="M${x1},${y1} C${x1},${(y1 + y2) / 2} ${x2},${(y1 + y2) / 2} ${x2},${y2}" fill="none" stroke="${G}" stroke-width="2"/>`;
  let s = '';
  s += cell(440, 46, 26, '#efe3ff', '#8b5cf6') + t(440, 20, 'Hematopoietic stem cell (bone marrow)', { size: 13, weight: 700 });
  s += link(440, 72, 230, 120) + link(440, 72, 650, 120);
  s += box(120, 120, 220, 34, '#fff1d6', '#d9a13b') + t(230, 143, 'MYELOID line', { weight: 800, size: 14, fill: '#8a5a00', cls: 'x' });
  s += box(540, 120, 220, 34, '#dbeafe', '#3b74ad') + t(650, 143, 'LYMPHOID line', { weight: 800, size: 14, fill: '#1d4f82', cls: 'x' });
  /* myeloid children */
  s += link(230, 154, 85, 210) + link(230, 154, 230, 210) + link(230, 154, 330, 210);
  s += neut(85, 236, 22, '#ffe8c2', '#c98a1f') + t(85, 278, 'Neutrophil', { size: 11.5, weight: 600 });
  s += cell(230, 236, 22, '#ffe8c2', '#c98a1f') + t(230, 278, 'Monocyte', { size: 11.5, weight: 600 });
  s += dend(330, 236, 17, '#ffe8c2', '#c98a1f') + t(336, 278, 'cDC', { size: 11.5, weight: 600 });
  /* monocyte forks again */
  s += link(230, 288, 150, 334) + link(230, 288, 290, 334);
  s += macro(150, 358, 20, '#ffe0e0', '#d64545') + t(150, 398, 'Macrophage', { size: 11.5, weight: 600 });
  s += dend(290, 358, 16, '#d8f5e0', '#2f9e5a') + t(290, 398, 'moDC', { size: 11.5, weight: 600 });
  s += t(222, 322, 'the fork that matters', { size: 11.5, italic: true, anchor: 'end', cls: 'dg-muted' });
  /* lymphoid children */
  s += link(650, 154, 540, 210) + link(650, 154, 650, 210) + link(650, 154, 770, 210);
  s += cell(540, 236, 22, '#dbeafe', '#3b74ad') + t(540, 278, 'T cell', { size: 11.5, weight: 600 });
  s += cell(650, 236, 22, '#dbeafe', '#3b74ad') + t(650, 278, 'B cell', { size: 11.5, weight: 600 });
  s += cell(770, 236, 22, '#dbeafe', '#3b74ad') + t(770, 278, 'NK cell', { size: 11.5, weight: 600 });
  s += link(540, 288, 480, 334) + link(540, 288, 610, 334);
  s += cell(480, 358, 20, '#cfe3f7', '#2f6ba3') + t(480, 398, 'CD4⁺ helper', { size: 11.5, weight: 600 });
  s += cell(610, 358, 20, '#cfe3f7', '#2f6ba3') + t(610, 398, 'CD8⁺ killer', { size: 11.5, weight: 600 });
  return svg(880, 415, 'Family tree of blood and immune cells', s);
};

/* ---------- 3. MHC I vs II, with the 1x8 / 2x4 trick ---------- */
DIAGRAMS.mhcRule = function () {
  const { t, box, cell, svg } = IMM;
  let s = '';
  /* MHC I side */
  s += box(20, 20, 400, 300, '#eef4ff', '#4a7fb5');
  s += t(220, 50, 'MHC class I', { weight: 800, size: 18, fill: '#1d4f82', cls: 'x' });
  s += t(220, 70, 'on almost every cell', { size: 12.5, italic: true, cls: 'dg-muted' });
  s += box(90, 95, 260, 86, '#ffffff', '#9aa3b2') + t(220, 120, 'Any body cell', { size: 13, weight: 700 });
  s += t(220, 142, 'shows its OWN inside pieces', { size: 12 }) + t(220, 162, '("what I am making")', { size: 11.5, cls: 'dg-muted' });
  /* platform + peptide */
  s += `<path d="M196,188 L196,206 M244,188 L244,206" stroke="#1d4f82" stroke-width="4" stroke-linecap="round"/>`;
  s += `<rect x="190" y="206" width="60" height="11" rx="5" fill="#1d4f82"/>`;
  s += `<rect x="204" y="195" width="32" height="9" rx="4" fill="#e05252"/>`;
  s += t(300, 204, 'peptide', { size: 11.5, fill: '#b42318', cls: 'x', anchor: 'start' });
  s += `<line x1="220" y1="222" x2="220" y2="244" stroke="#7c8799" stroke-width="2" marker-end="url(#im-ar)"/>`;
  s += cell(220, 272, 24, '#cfe3f7', '#2f6ba3') + t(220, 310, 'CD8⁺ killer T cell', { size: 13, weight: 700 });
  /* MHC II side */
  s += box(460, 20, 400, 300, '#f3e8ff', '#8b5cf6');
  s += t(660, 50, 'MHC class II', { weight: 800, size: 18, fill: '#5b21b6', cls: 'x' });
  s += t(660, 70, 'only on antigen-presenting cells', { size: 12.5, italic: true, cls: 'dg-muted' });
  s += box(530, 95, 260, 86, '#ffffff', '#9aa3b2') + t(660, 120, 'DC, macrophage, B cell', { size: 13, weight: 700 });
  s += t(660, 142, 'shows pieces it ATE from outside', { size: 12 }) + t(660, 162, '("what I found out there")', { size: 11.5, cls: 'dg-muted' });
  s += `<path d="M636,188 L636,206 M684,188 L684,206" stroke="#5b21b6" stroke-width="4" stroke-linecap="round"/>`;
  s += `<rect x="630" y="206" width="60" height="11" rx="5" fill="#5b21b6"/>`;
  s += `<rect x="644" y="195" width="32" height="9" rx="4" fill="#2f9e5a"/>`;
  s += t(740, 204, 'peptide', { size: 11.5, fill: '#1b6b3a', cls: 'x', anchor: 'start' });
  s += `<line x1="660" y1="222" x2="660" y2="244" stroke="#7c8799" stroke-width="2" marker-end="url(#im-ar)"/>`;
  s += cell(660, 272, 24, '#e6d4ff', '#7c3aed') + t(660, 310, 'CD4⁺ helper T cell', { size: 13, weight: 700 });
  /* the trick */
  s += box(230, 338, 420, 46, '#fff6e8', '#d9a13b', 23);
  s += t(440, 358, 'THE TRICK:   1 × 8 = 8   ·   2 × 4 = 8', { weight: 800, size: 15, fill: '#8a5a00', cls: 'x' });
  s += t(440, 376, 'MHC 1 pairs with CD8 · MHC 2 pairs with CD4 · both make 8', { size: 11.5, fill: '#8a5a00', cls: 'x' });
  return svg(880, 396, 'MHC class I presents to CD8 T cells and MHC class II presents to CD4 T cells', s);
};
