'use strict';
/* =========================================================
   Endocrine (androgen) axis figure.
   Panel A: sagittal head section + urogenital tract.
   Panel B: hormone cascade.
   ========================================================= */
(function () {
  const GRAY = '#8b94a3';
  const INK = '#1d2330';
  const C = {
    hypo: '#9b7ede',
    pit: '#ef8fb0',
    adr: '#f0b429',
    testis: '#5b9bd5',
    prostate: '#e2725b',
    brain: '#e7d9c9',
    brainEdge: '#b9a68f',
    bone: '#dfe3ea',
    boneEdge: '#aeb6c2',
    skin: '#f3e3d8',
    skinEdge: '#c9ab98',
    kidney: '#c08552',
    kidneyEdge: '#8d5f3a',
    bladder: '#bcd9f2',
    bladderEdge: '#6f9bc6',
    tube: '#c3cbd6'
  };

  /* ---------- primitives ---------- */
  function text(x, y, s, o) {
    o = o || {};
    const lines = Array.isArray(s) ? s : [s];
    const size = o.size || 12, lh = o.lh || size * 1.32;
    const cls = o.dark ? '' : ' class="' + (o.cls || 'dg-text') + '"';
    const fill = o.fill ? ' fill="' + o.fill + '"' : (o.dark ? ' fill="' + INK + '"' : '');
    return '<text x="' + x + '" y="' + y + '" font-size="' + size + '" text-anchor="' + (o.anchor || 'start') +
      '" font-weight="' + (o.weight || 400) + '"' + cls + fill +
      (o.italic ? ' font-style="italic"' : '') +
      (o.ls ? ' letter-spacing="' + o.ls + '"' : '') + '>' +
      lines.map((l, i) => '<tspan x="' + x + '" dy="' + (i ? lh : 0) + '">' + l + '</tspan>').join('') + '</text>';
  }
  const path = (d, fill, stroke, sw, extra) =>
    '<path d="' + d + '" fill="' + (fill || 'none') + '"' +
    (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.4) + '" stroke-linejoin="round" stroke-linecap="round"' : '') +
    (extra || '') + '/>';
  const ell = (cx, cy, rx, ry, fill, stroke, sw, extra) =>
    '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + fill + '"' +
    (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.4) + '"' : '') + (extra || '') + '/>';
  const rect = (x, y, w, h, fill, o) => {
    o = o || {};
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (o.r === undefined ? 9 : o.r) +
      '" fill="' + fill + '"' + (o.stroke ? ' stroke="' + o.stroke + '" stroke-width="' + (o.sw || 1.3) + '"' : '') +
      (o.dash ? ' stroke-dasharray="5 4"' : '') + '/>';
  };
  // label with a thin leader line and a small anchor dot
  function tag(ax, ay, tx, ty, title, sub, anchor) {
    const a = anchor || 'start';
    let s = '<line x1="' + ax + '" y1="' + ay + '" x2="' + tx + '" y2="' + ty + '" stroke="' + GRAY + '" stroke-width="1" stroke-dasharray="2.5 2.5"/>';
    s += '<circle cx="' + ax + '" cy="' + ay + '" r="2.6" fill="' + GRAY + '"/>';
    const lx = a === 'end' ? tx - 6 : tx + 6;
    s += text(lx, ty + 3.5, title, { anchor: a, size: 11.5, weight: 700 });
    if (sub) s += text(lx, ty + 17, sub, { anchor: a, size: 10, cls: 'dg-muted' });
    return s;
  }

  /* ---------- A1: sagittal head ---------- */
  // the hypothalamus-pituitary unit, drawn at its own coordinates so the
  // magnified inset can reuse it through a transform
  function hpUnit() {
    let o = path('M142,146 C143,166 175,166 176,146', '#eef1f6', '#aeb6c2', 2.2);
    o += ell(166, 130, 16, 8.5, C.hypo, '#6f4fb0', 1.4);
    o += path('M163,138 C161,142 160,145 159,148', 'none', '#c98aa8', 2.8);
    o += ell(159, 154, 12, 9, C.pit, '#c55f87', 1.5);
    return o;
  }

  function head() {
    let s = '';
    // face profile, facing left
    s += path('M196,24 C152,24 118,50 110,90 C108,100 102,106 93,114 C85,121 79,127 83,132 ' +
      'C87,136 93,135 95,139 C97,145 93,149 95,153 C97,158 103,157 105,163 ' +
      'C107,171 103,179 111,185 C121,192 143,196 162,194 L162,214 L238,214 ' +
      'C250,194 258,174 262,154 C270,124 266,70 240,44 C226,30 212,24 196,24 Z',
      'url(#axSkin)', C.skinEdge, 1.6);
    // cranial vault
    s += path('M196,34 C158,34 128,56 121,92 C117,112 120,132 134,144 L216,144 ' +
      'C242,136 254,112 252,88 C249,56 228,34 196,34 Z', C.bone, C.boneEdge, 1.3);
    // cerebrum
    s += path('M196,42 C162,42 135,62 129,95 C126,113 131,129 143,137 L208,137 ' +
      'C230,130 244,108 242,88 C239,60 222,42 196,42 Z', 'url(#axBrain)', C.brainEdge, 1.4);
    // sulci
    s += path('M146,64 C158,74 156,88 144,98', 'none', C.brainEdge, 1.1);
    s += path('M172,48 C182,62 178,80 164,90', 'none', C.brainEdge, 1.1);
    s += path('M202,46 C210,62 206,82 192,92', 'none', C.brainEdge, 1.1);
    s += path('M228,56 C234,72 228,90 214,98', 'none', C.brainEdge, 1.1);
    s += path('M150,110 C168,118 190,116 206,106', 'none', C.brainEdge, 1.1);
    s += path('M188,124 C202,130 216,127 228,118', 'none', C.brainEdge, 1.1);
    // corpus callosum
    s += path('M150,118 C162,102 190,98 208,110', 'none', '#cbb79e', 2.2);
    // brainstem stub descending toward the neck
    s += path('M184,131 C182,143 186,153 193,161 L207,155 C200,147 198,139 199,131 Z', '#dccab5', C.brainEdge, 1.3);
    s += hpUnit();
    // zoom source marker
    s += '<circle cx="163" cy="142" r="27" fill="none" stroke="#8f74d4" stroke-width="1.3" stroke-dasharray="4 4"/>';
    s += '<line x1="190" y1="140" x2="296" y2="116" stroke="#8f74d4" stroke-width="1.1" stroke-dasharray="4 4"/>';

    // magnified inset
    s += '<circle cx="366" cy="112" r="68" fill="#fcfbff" stroke="#8f74d4" stroke-width="1.6"/>';
    s += '<g clip-path="url(#axZoom)"><g transform="translate(366,112) scale(2.35) translate(-163,-142)">';
    s += path('M98,74 C128,128 202,136 244,106 L244,62 L98,62 Z', 'url(#axBrain)', C.brainEdge, 1.1);
    s += hpUnit();
    s += '</g></g>';
    s += text(366, 194, 'magnified', { anchor: 'middle', size: 9.5, italic: true, cls: 'dg-muted' });

    // colour key
    s += '<circle cx="302" cy="214" r="6" fill="' + C.hypo + '" stroke="#6f4fb0" stroke-width="1.2"/>';
    s += text(314, 218, 'Hypothalamus', { size: 11.5, weight: 700 });
    s += text(314, 231, 'base of the brain', { size: 10, cls: 'dg-muted' });
    s += '<circle cx="302" cy="248" r="6" fill="' + C.pit + '" stroke="#c55f87" stroke-width="1.2"/>';
    s += text(314, 252, 'Pituitary gland', { size: 11.5, weight: 700 });
    s += text(314, 265, 'hangs just below it, in a', { size: 10, cls: 'dg-muted' });
    s += text(314, 277, 'bony pocket (sella turcica)', { size: 10, cls: 'dg-muted' });
    s += text(170, 240, 'Sagittal section of the head', { anchor: 'middle', size: 11, italic: true, cls: 'dg-muted' });
    return s;
  }

  /* ---------- A2: urogenital tract ---------- */
  function uroTract() {
    const Y = 300;
    let s = '';
    // kidneys, hilum facing the midline
    const kidney = (cx, flip) => {
      const k = flip ? -1 : 1;
      let o = path('M' + cx + ',' + (Y + 4) + ' c' + (-19 * k) + ',0 ' + (-30 * k) + ',14 ' + (-30 * k) + ',31 ' +
        'c0,17 ' + (11 * k) + ',31 ' + (30 * k) + ',31 c' + (12 * k) + ',0 ' + (21 * k) + ',-7 ' + (21 * k) + ',-13 ' +
        'c0,-6 ' + (-9 * k) + ',-7 ' + (-9 * k) + ',-18 c0,-11 ' + (9 * k) + ',-12 ' + (9 * k) + ',-18 ' +
        'c0,-6 ' + (-9 * k) + ',-13 ' + (-21 * k) + ',-13 Z', 'url(#axKidney)', C.kidneyEdge, 1.5);
      o += path('M' + (cx - 28 * k) + ',' + (Y + 8) + ' c' + (4 * k) + ',-15 ' + (26 * k) + ',-17 ' + (32 * k) + ',-3 ' +
        'c' + (-9 * k) + ',6 ' + (-23 * k) + ',7 ' + (-32 * k) + ',3 Z', C.adr, '#c98f12', 1.4);
      return o;
    };
    s += kidney(106, false);
    s += kidney(286, true);
    // ureters: slim curved tubes into the upper bladder
    s += path('M127,' + (Y + 38) + ' C146,' + (Y + 62) + ' 158,' + (Y + 80) + ' 169,' + (Y + 92), 'none', C.tube, 2.2);
    s += path('M265,' + (Y + 38) + ' C246,' + (Y + 62) + ' 234,' + (Y + 80) + ' 223,' + (Y + 92), 'none', C.tube, 2.2);
    // bladder with a tapering neck
    s += path('M158,' + (Y + 102) + ' C158,' + (Y + 80) + ' 176,' + (Y + 70) + ' 196,' + (Y + 70) +
      ' C216,' + (Y + 70) + ' 234,' + (Y + 80) + ' 234,' + (Y + 102) +
      ' C234,' + (Y + 118) + ' 222,' + (Y + 128) + ' 208,' + (Y + 131) +
      ' L206,' + (Y + 140) + ' L186,' + (Y + 140) + ' L184,' + (Y + 131) +
      ' C170,' + (Y + 128) + ' 158,' + (Y + 118) + ' 158,' + (Y + 102) + ' Z', 'url(#axBladder)', C.bladderEdge, 1.5);
    // seminal vesicles, angled behind the bladder base
    s += path('M180,' + (Y + 146) + ' C166,' + (Y + 140) + ' 152,' + (Y + 142) + ' 148,' + (Y + 150) +
      ' C145,' + (Y + 157) + ' 158,' + (Y + 161) + ' 172,' + (Y + 157) + ' Z', '#cdb7e0', '#9a7ec0', 1.3);
    s += path('M212,' + (Y + 146) + ' C226,' + (Y + 140) + ' 240,' + (Y + 142) + ' 244,' + (Y + 150) +
      ' C247,' + (Y + 157) + ' 234,' + (Y + 161) + ' 220,' + (Y + 157) + ' Z', '#cdb7e0', '#9a7ec0', 1.3);
    // prostate, directly below the bladder neck
    s += ell(196, Y + 158, 26, 17, 'url(#axProstate)', '#b8503e', 1.6);
    // urethra
    s += path('M196,' + (Y + 134) + ' L196,' + (Y + 200), 'none', '#9aa3b0', 2.4);
    // vas deferens, curving up from each testis
    s += path('M152,' + (Y + 202) + ' C150,' + (Y + 186) + ' 158,' + (Y + 168) + ' 174,' + (Y + 160), 'none', C.tube, 2);
    s += path('M240,' + (Y + 202) + ' C242,' + (Y + 186) + ' 234,' + (Y + 168) + ' 218,' + (Y + 160), 'none', C.tube, 2);
    // testes
    s += ell(150, Y + 219, 17, 21, 'url(#axTestis)', '#3f74a8', 1.6);
    s += ell(242, Y + 219, 17, 21, 'url(#axTestis)', '#3f74a8', 1.6);
    s += path('M150,' + (Y + 202) + ' c-12,5 -16,15 -14,23', 'none', '#3f74a8', 1.2);
    s += path('M242,' + (Y + 202) + ' c12,5 16,15 14,23', 'none', '#3f74a8', 1.2);

    s += tag(82, Y + 2, 58, Y - 26, 'Adrenal glands', 'caps on each kidney', 'end');
    s += tag(80, Y + 40, 58, Y + 36, 'Kidney', null, 'end');
    s += tag(162, Y + 100, 58, Y + 96, 'Bladder', null, 'end');
    s += tag(150, Y + 152, 58, Y + 140, 'Seminal vesicle', null, 'end');
    s += tag(172, Y + 164, 58, Y + 172, 'Prostate', 'below the bladder,', 'end');
    s += text(52, Y + 202, 'around the urethra', { anchor: 'end', size: 10, cls: 'dg-muted' });
    s += tag(133, Y + 219, 58, Y + 228, 'Testes', 'make testosterone', 'end');
    s += text(196, Y + 266, 'Urogenital tract (front view)', { anchor: 'middle', size: 11, italic: true, cls: 'dg-muted' });
    return s;
  }

  /* ---------- B: hormone cascade ---------- */
  function cascade() {
    const X = 620, W = 200;
    let s = '';
    const node = (y, fill, edge, title, sub) => {
      let o = rect(X, y, W, 50, fill, { r: 11, stroke: edge, sw: 1.5 });
      o += text(X + W / 2, y + 21, title, { anchor: 'middle', size: 13, weight: 700, dark: true });
      o += text(X + W / 2, y + 38, sub, { anchor: 'middle', size: 10.5, dark: true });
      return o;
    };
    const down = (y1, y2) => '<line x1="' + (X + W / 2) + '" y1="' + y1 + '" x2="' + (X + W / 2) + '" y2="' + y2 +
      '" stroke="' + GRAY + '" stroke-width="2.2" marker-end="url(#axArrow)"/>';
    const horm = (y, label) => {
      const w = label.length * 6.6 + 18;
      return rect(X + W + 16, y - 12, w, 22, '#fff4e2', { r: 11, stroke: '#e0a640', sw: 1.2 }) +
        text(X + W + 16 + w / 2, y + 3.5, label, { anchor: 'middle', size: 11.5, weight: 700, fill: '#9a5b06', cls: 'x' });
    };

    s += node(26, '#ece2fb', '#9b7ede', 'Hypothalamus', 'releases GnRH in pulses');
    s += down(76, 108); s += horm(93, 'GnRH');
    s += node(112, '#fde4ed', '#ef8fb0', 'Pituitary gland', 'releases LH (and FSH)');
    s += down(162, 194); s += horm(179, 'LH');
    s += node(198, '#dcebf9', '#5b9bd5', 'Testes · Leydig cells', '~90–95% of androgens');
    s += down(248, 288); s += horm(269, 'Testosterone');
    s += node(292, '#fae0da', '#e2725b', 'Prostate cell', '5α-reductase converts T → DHT');
    s += down(342, 374); s += horm(359, 'DHT');
    s += rect(X, 378, W, 50, '#e4f3e9', { r: 11, stroke: '#4c9a6a', sw: 1.5 });
    s += text(X + W / 2, 399, 'Androgen receptor ON', { anchor: 'middle', size: 13, weight: 700, dark: true });
    s += text(X + W / 2, 416, 'growth · survival · PSA output', { anchor: 'middle', size: 10.5, dark: true });

    // adrenal side input
    s += rect(X - 144, 198, 134, 50, '#fdf0d2', { r: 11, stroke: '#f0b429', sw: 1.5 });
    s += text(X - 77, 219, 'Adrenal glands', { anchor: 'middle', size: 12.5, weight: 700, dark: true });
    s += text(X - 77, 236, 'driven by ACTH', { anchor: 'middle', size: 10.5, dark: true });
    s += path('M' + (X - 10) + ',248 v34 h' + (W / 2 + 10) + ' v8', 'none', GRAY, 2.2, ' marker-end="url(#axArrow)"');
    s += text(X - 77, 266, 'weak androgens (DHEA),', { anchor: 'middle', size: 10, cls: 'dg-muted' });
    s += text(X - 77, 279, 'made via CYP17A1', { anchor: 'middle', size: 10, italic: true, cls: 'dg-muted' });

    // negative feedback
    const fx = X + W + 116;
    s += path('M' + (X + W + 14) + ',223 H' + fx + ' V44 H' + (X + W + 14), 'none', '#5f8dd3', 1.8, ' stroke-dasharray="6 4" marker-end="url(#axArrowBlue)"');
    s += text(X + W + 66, 34, 'negative feedback', { anchor: 'middle', size: 10.5, weight: 700, fill: '#3f6fb5', cls: 'x' });
    return s;
  }

  function hormoneAxis() {
    const defs = '<defs>' +
      '<marker id="axArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="' + GRAY + '"/></marker>' +
      '<marker id="axArrowBlue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#5f8dd3"/></marker>' +
      '<clipPath id="axZoom"><circle cx="366" cy="112" r="68"/></clipPath>' +
      '<linearGradient id="axSkin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f8ece3"/><stop offset="1" stop-color="#ead5c6"/></linearGradient>' +
      '<linearGradient id="axBrain" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0e4d5"/><stop offset="1" stop-color="#dcc9b3"/></linearGradient>' +
      '<linearGradient id="axKidney" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d49a68"/><stop offset="1" stop-color="#a9703f"/></linearGradient>' +
      '<linearGradient id="axBladder" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d6e9f9"/><stop offset="1" stop-color="#a7c9e8"/></linearGradient>' +
      '<linearGradient id="axProstate" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ef8e78"/><stop offset="1" stop-color="#d05f48"/></linearGradient>' +
      '<linearGradient id="axTestis" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8fc0e8"/><stop offset="1" stop-color="#5287bd"/></linearGradient>' +
      '</defs>';
    let s = defs;
    // panel headers
    s += text(196, 16, 'WHERE THE ORGANS SIT', { anchor: 'middle', size: 10.5, weight: 800, ls: '1.2', cls: 'dg-muted' });
    s += text(726, 16, 'HOW THE SIGNAL TRAVELS', { anchor: 'middle', size: 10.5, weight: 800, ls: '1.2', cls: 'dg-muted' });
    s += '<line x1="462" y1="28" x2="462" y2="584" stroke="' + GRAY + '" stroke-width="1" stroke-dasharray="4 5" opacity=".5"/>';
    s += head();
    s += uroTract();
    s += cascade();
    return '<svg class="dg" viewBox="-58 0 1010 600" role="img" ' +
      'aria-label="Anatomy of the androgen axis and the hormone cascade from hypothalamus to prostate" ' +
      'xmlns="http://www.w3.org/2000/svg" font-family="Inter, -apple-system, Segoe UI, Roboto, sans-serif">' + s + '</svg>';
  }

  if (typeof DIAGRAMS !== 'undefined') DIAGRAMS.hormoneAxis = hormoneAxis;
})();
