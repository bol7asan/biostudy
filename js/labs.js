'use strict';
/* =========================================================
   Hands-on diagrams. A lesson asks for one with <div class="lab" data-lab="name"></div>
   ========================================================= */
const LABS = {};
const calmMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function mountLabs(root) {
  root.querySelectorAll('[data-lab]').forEach(el => { const f = LABS[el.dataset.lab]; if (f && !el.firstChild) f(el); });
}
const labSwitch = (name, label, on) => `<label class="lab-switch"><input type="checkbox" name="${name}" ${on ? 'checked' : ''}><i></i><span>${label}</span></label>`;

/* ---------- cohesin and CTCF: a rope with magnets, and its Hi-C map ----------
   24 beads: three loops of 8, each half A and half B. The rope and the map use the same beads. */
LABS.cohesin = function (el) {
  const N = 24, isA = i => Math.floor(i / 4) % 2 === 0;
  const A = '#d9822b', B = '#3b74ad';
  el.innerHTML = `
    <p class="lab-title">Try it: take the motor away</p>
    <div class="lab-controls">${labSwitch('cohesin', 'Cohesin (the motor)', true)}${labSwitch('ctcf', 'CTCF (the stop signs)', true)}</div>
    <div class="lab-pair">
      <div><p class="lab-cap">The rope: one piece of chromosome</p>
        <svg viewBox="0 76 400 190" role="img" aria-label="A chain of 24 beads, active and silent, folded by cohesin rings"><polyline class="rope" fill="none" stroke-width="4" stroke-linejoin="round"/><g class="rings"></g><g class="beads"></g></svg>
        <p class="lab-key"><i style="background:${A}"></i>Active (A) <i style="background:${B}"></i>Silent (B) <i class="ring-key"></i>Cohesin</p></div>
      <div><p class="lab-cap">Its Hi-C map: darker means they touch more</p>
        <canvas width="480" height="480" role="img" aria-label="Contact map of the same 24 beads"></canvas></div>
    </div>
    <p class="lab-say" aria-live="polite"></p>
    <p class="lab-hint">Point at a square on the map to light up the two beads it compares. This is a drawing of the idea, not real data.</p>`;
  const q = s => el.querySelector(s), rope = q('.rope'), rings = q('.rings'), beadsG = q('.beads'), cv = q('canvas'), g = cv.getContext('2d');
  beadsG.innerHTML = Array.from({ length: N }, (_, i) => `<circle r="9" fill="${isA(i) ? A : B}"/>`).join('');
  const dots = [...beadsG.children];

  /* loops: list of [first, last] bead held by a ring */
  const looped = loops => {
    const pos = [], ring = [];
    loops.forEach(([a, b], k) => {
      const n = b - a + 1, cx = (a + n / 2) / N * 400, r = n * 6.6, cy = 238 - r;
      for (let i = 0; i < n; i++) { const th = Math.PI / 2 + .34 + (i / (n - 1)) * (Math.PI * 2 - .68); pos.push([cx + Math.cos(th) * r, cy + Math.sin(th) * r]); }
      ring.push([cx, 238]);
    });
    return { pos, ring };
  };
  const STOPPED = looped([[0, 7], [8, 15], [16, 23]]);
  const ROAMING = [looped([[0, 4], [5, 14], [15, 23]]), looped([[0, 10], [11, 17], [18, 23]]), looped([[0, 5], [6, 12], [13, 23]])];
  /* no motor: like gathers with like, A blocks on the left and B blocks on the right */
  const SORTED = { ring: [], pos: Array.from({ length: N }, (_, i) => {
    const block = Math.floor(i / 4), k = i % 4, row = Math.floor(block / 2), left = isA(i);
    return [(left ? 82 : 262) + k * 19 + (row % 2 ? 9 : 0), 100 + row * 44 + (k % 2) * 17];
  }) };

  const mapFor = (co, ct) => {
    const m = new Float32Array(N * N);
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
      const d = Math.abs(i - j), room = Math.floor(i / 8) === Math.floor(j / 8), lo = Math.min(i, j), hi = Math.max(i, j);
      let v = .62 * Math.exp(-d / (co ? 3.2 : 2.2));
      if (isA(i) === isA(j)) v += co ? .1 : .3;
      if (co && ct && room) v += .24;
      if (co && !ct) v += .16 * Math.exp(-d / 7);
      if (co && ct && lo % 8 === 0 && hi === lo + 7) v += .55;
      m[i * N + j] = Math.min(1, v);
    }
    return m;
  };
  let cur = { pos: STOPPED.pos.map(p => p.slice()), map: mapFor(true, true) }, raf = 0, roam = 0, timer = 0, picked = null;
  const paint = () => {
    rope.setAttribute('points', cur.pos.map(p => p.map(v => v.toFixed(1)).join()).join(' '));
    dots.forEach((d, i) => { d.setAttribute('cx', cur.pos[i][0]); d.setAttribute('cy', cur.pos[i][1]); d.classList.toggle('hot', !!picked && picked.includes(i)); });
    const c = cv.width / N;
    g.clearRect(0, 0, cv.width, cv.height);
    g.fillStyle = '#c93636';
    for (let i = 0; i < N * N; i++) { g.globalAlpha = .04 + cur.map[i] * .96; g.fillRect((i % N) * c, Math.floor(i / N) * c, c + .5, c + .5); }
    g.globalAlpha = 1;
    if (picked) { g.strokeStyle = '#111827'; g.lineWidth = 4; g.strokeRect(picked[1] * c + 2, picked[0] * c + 2, c - 4, c - 4); }
  };
  const move = (shape, map) => {
    cancelAnimationFrame(raf);
    rings.innerHTML = shape.ring.map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="22" ry="11" fill="none" stroke="#8b5cf6" stroke-width="6"/>`).join('');
    const p0 = cur.pos.map(p => p.slice()), m0 = cur.map.slice(), t0 = performance.now(), T = calmMotion() ? 1 : 900;
    const step = now => {
      if (!document.body.contains(el)) return;
      const u = Math.min(1, Math.max(0, now - t0) / T), e = 1 - Math.pow(1 - u, 3);
      cur.pos = p0.map((p, i) => [p[0] + (shape.pos[i][0] - p[0]) * e, p[1] + (shape.pos[i][1] - p[1]) * e]);
      cur.map = m0.map((v, i) => v + (map[i] - v) * e);
      paint();
      if (u < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  };
  const SAY = {
    '11': '<b>Normal cell.</b> Cohesin reels in rope until it hits CTCF, so the same three loops form every time: three dark squares (TADs), each with a dot at its corner. The motor keeps holding A beads next to B beads, so the checkerboard is faint.',
    '01': '<b>Cohesin gone.</b> Nothing holds the loops, so the squares and corner dots vanish. The magnets were never the motor\'s job: A still finds A and B still finds B. With nothing dragging them together, they sort better and the <b>checkerboard gets sharper</b>.',
    '10': '<b>CTCF gone, motor still running.</b> Loops still form, but nothing tells them where to stop, so they land in a different place in each cell. Averaged over many cells, the squares and dots blur away. The checkerboard stays (Nora et al., <i>Cell</i> 2017).',
    '00': '<b>Both gone.</b> This looks the same as losing cohesin alone. Stop signs do nothing when there is no motor to stop.'
  };
  const update = () => {
    const co = q('[name=cohesin]').checked, ct = q('[name=ctcf]').checked, map = mapFor(co, ct);
    clearInterval(timer);
    q('.lab-say').innerHTML = SAY[`${+co}${+ct}`];
    if (co && !ct) {
      move(ROAMING[roam], map);
      if (!calmMotion()) timer = setInterval(() => {
        if (!document.body.contains(el)) return clearInterval(timer);
        roam = (roam + 1) % ROAMING.length; move(ROAMING[roam], map);
      }, 2200);
    } else move(co ? STOPPED : SORTED, map);
  };
  el.querySelectorAll('input').forEach(i => i.addEventListener('change', update));
  const point = e => {
    const r = cv.getBoundingClientRect(), f = v => Math.max(0, Math.min(N - 1, Math.floor(v * N)));
    picked = [f((e.clientY - r.top) / r.height), f((e.clientX - r.left) / r.width)]; paint();
  };
  cv.addEventListener('pointermove', point); cv.addEventListener('pointerdown', point);
  cv.addEventListener('pointerleave', () => { picked = null; paint(); });
  update();
};

/* ---------- learning rate: gradient descent on loss = w * w ---------- */
LABS.learningRate = function (el) {
  const START = -1.8, LIM = 2.3;
  el.innerHTML = `
    <p class="lab-title">Try it: set the learning rate yourself</p>
    <div class="lab-controls"><label class="lab-range"><span>Learning rate <output></output></span><input type="range" min="1" max="110" value="5"></label>
      <button class="btn" type="button" data-do="step">Take one step</button><button class="btn primary" type="button" data-do="run">Run 20 steps</button><button class="btn ghost" type="button" data-do="reset">Start again</button></div>
    <div class="lab-pair">
      <div><p class="lab-cap">The valley: height is the loss</p><svg class="valley" viewBox="0 0 400 260" role="img" aria-label="Bowl-shaped loss curve with a ball on it"></svg></div>
      <div><p class="lab-cap">Loss after each step</p><svg class="track" viewBox="0 0 400 260" role="img" aria-label="Loss plotted against step number"></svg></div>
    </div>
    <p class="lab-say" aria-live="polite"></p>`;
  const q = s => el.querySelector(s), range = q('input'), say = q('.lab-say');
  let w = [START], timer = 0;
  const X = v => 200 + v / LIM * 185, Y = l => 232 - l / (LIM * LIM) * 212;
  const bowl = Array.from({ length: 61 }, (_, i) => { const v = -LIM + i / 60 * LIM * 2; return `${X(v).toFixed(1)},${Y(v * v).toFixed(1)}`; }).join(' ');
  const lr = () => range.value / 100;
  const draw = () => {
    q('output').textContent = lr().toFixed(2);
    const on = w.filter(v => Math.abs(v) <= LIM), last = w[w.length - 1], off = Math.abs(last) > LIM;
    const pts = on.map(v => `${X(v).toFixed(1)},${Y(v * v).toFixed(1)}`);
    q('.valley').innerHTML = `<polyline points="${bowl}" class="lab-axis" fill="none" stroke-width="3"/><text x="200" y="254" class="dg-muted" text-anchor="middle" font-size="14">weight</text>
      <polyline points="${pts.join(' ')}" fill="none" stroke="var(--primary)" stroke-width="2" stroke-dasharray="5 4"/>${pts.map(p => `<circle cx="${p.split(',')[0]}" cy="${p.split(',')[1]}" r="4" fill="var(--primary)"/>`).join('')}
      ${off ? `<text x="200" y="40" text-anchor="middle" font-size="16" font-weight="700" class="lab-bad">The ball has left the valley</text>` : `<circle cx="${X(last)}" cy="${Y(last * last)}" r="11" fill="#e0752d"/>`}`;
    const cap = LIM * LIM, tx = i => 44 + i / 20 * 340, ty = l => 220 - l / cap * 196;
    const out = w.findIndex(v => v * v > cap), shown = out < 0 ? w : w.slice(0, out);
    const line = shown.map((v, i) => `${tx(i).toFixed(1)},${ty(v * v).toFixed(1)}`);
    let exit = '';                                // the line leaves through the top of the chart
    if (out > 0) {
      const a = w[out - 1] ** 2, b = w[out] ** 2, u = (cap * 1.08 - a) / (b - a), x = tx(out - 1 + Math.min(1, u));
      exit = `<line x1="${tx(out - 1)}" y1="${ty(a)}" x2="${x}" y2="${ty(a + (b - a) * Math.min(1, u))}" stroke="var(--primary)" stroke-width="2.5"/><text x="${x + 14}" y="30" font-size="16" font-weight="700" class="lab-bad">Off the chart, still climbing</text>`;
    }
    q('.track').innerHTML = `<path d="M44,16V220H388" class="lab-axis" fill="none" stroke-width="2"/>
      ${[0, 10, 20].map(i => `<text x="${tx(i)}" y="238" class="dg-muted" text-anchor="middle" font-size="13">${i}</text>`).join('')}<text x="216" y="255" class="dg-muted" text-anchor="middle" font-size="14">step</text>
      <text x="36" y="224" class="dg-muted" text-anchor="end" font-size="13">0</text><text transform="translate(18 118) rotate(-90)" class="dg-muted" text-anchor="middle" font-size="14">loss</text>
      <polyline points="${line.join(' ')}" fill="none" stroke="var(--primary)" stroke-width="2.5"/>${exit}${line.map(p => `<circle cx="${p.split(',')[0]}" cy="${p.split(',')[1]}" r="4" fill="var(--primary)"/>`).join('')}`;
    const n = w.length - 1, loss = last * last, r = lr();
    const about = r < .1 ? 'Tiny steps. It heads the right way but <b>crawls</b>.'
      : r <= .5 ? 'Sensible steps. It slides down one side and <b>settles</b> quickly.'
      : r < 1 ? 'Big steps. It <b>jumps across</b> the valley each time, but every jump lands lower.'
      : r === 1 ? 'It bounces between the same two points <b>forever</b>. The loss never changes.'
      : 'Every jump lands <b>higher</b> than the last. The loss blows up, which in real code ends as <code>nan</code>.';
    say.innerHTML = `${about} ${n ? `After ${plural(n, 'step')}, the loss is <b>${loss < .001 ? 'under 0.001' : loss > 1000 ? 'over 1,000' : loss.toFixed(3)}</b>.` : 'Press a button to roll the ball.'}`;
    q('[data-do=step]').disabled = q('[data-do=run]').disabled = n >= 20;
  };
  const step = () => { const v = w[w.length - 1]; w.push(v - lr() * 2 * v); draw(); };      // slope of w*w is 2w
  const stop = () => { clearInterval(timer); timer = 0; };
  const reset = () => { stop(); w = [START]; draw(); };
  range.addEventListener('input', reset);
  el.addEventListener('click', e => {
    const what = e.target.dataset.do;
    if (what === 'reset') reset();
    if (what === 'step') { stop(); step(); }
    if (what === 'run' && !timer) {
      if (calmMotion()) { while (w.length <= 20) step(); return; }
      timer = setInterval(() => { if (!document.body.contains(el) || w.length > 20) return stop(); step(); }, 170);
    }
  });
  draw();
};

/* ---------- PD-1: three switches decide whether the T cell kills ---------- */
LABS.pd1 = function (el) {
  const tumour = [[300, 80], [352, 118], [300, 158], [354, 202], [296, 236], [404, 160]];
  el.innerHTML = `
    <p class="lab-title">Try it: will this tumour respond?</p>
    <div class="lab-controls">${labSwitch('tcell', 'T cells in the tumour', true)}${labSwitch('pdl1', 'Tumour shows PD-L1', true)}${labSwitch('drug', 'Give anti-PD-1', false)}</div>
    <svg class="pd" viewBox="0 0 460 300" role="img" aria-label="A T cell facing tumour cells">
      <g class="pd-tumour">${tumour.map(([x, y], i) => `<g class="pd-cell" style="--d:${i * .13}s"><circle cx="${x}" cy="${y}" r="${i === 2 ? 34 : 28}" fill="#f3c4d3" stroke="#c2255c" stroke-width="3"/><circle cx="${x}" cy="${y}" r="12" fill="#c2255c" opacity=".55"/></g>`).join('')}</g>
      <g class="pd-ligand"><path d="M266,158h-50" stroke="#c2255c" stroke-width="7" stroke-linecap="round"/><text x="244" y="190" text-anchor="middle" font-size="14" font-weight="700" class="dg-text">PD-L1</text></g>
      <g class="pd-t"><circle cx="128" cy="158" r="52" fill="#cfe2f7" stroke="#2f6fb0" stroke-width="3"/><circle cx="120" cy="158" r="22" fill="#2f6fb0" opacity=".5"/>
        <path d="M180,158h26m0,-11v22" stroke="#2f6fb0" stroke-width="7" stroke-linecap="round" fill="none"/><text x="194" y="132" text-anchor="middle" font-size="14" font-weight="700" class="dg-text">PD-1</text>
        <text x="128" y="234" text-anchor="middle" font-size="15" font-weight="700" class="dg-text">T cell</text>
        <g class="pd-drug"><path d="M218,158h12m0,0l14,-13m-14,13l14,13" stroke="#2f9e5a" stroke-width="7" stroke-linecap="round" fill="none"/></g></g>
      <g class="pd-shots">${[0, 1].map(i => `<circle cx="176" cy="${106 + i * 104}" r="6" fill="#e0752d" style="--d:${i * .3}s"/>`).join('')}</g>
    </svg>
    <p class="lab-say" aria-live="polite"></p>`;
  const v = n => el.querySelector(`[name=${n}]`).checked;
  const update = () => {
    const t = v('tcell'), l = v('pdl1'), d = v('drug'), kill = t && (!l || d);
    el.classList.toggle('no-t', !t); el.classList.toggle('no-l', !l); el.classList.toggle('no-d', !(d && t)); el.classList.toggle('kill', kill);
    el.querySelector('.lab-say').innerHTML =
      !t ? (d ? '<b>Nothing happens.</b> The drug only releases a brake. With no T cells in the tumour, there is nothing to release. This is why "cold" tumours rarely respond to anti-PD-1 alone.'
              : '<b>Cold tumour.</b> No T cells have arrived, so the tumour grows whether or not it shows PD-L1.')
      : kill && l ? '<b>Brake released.</b> The antibody covers PD-1, so PD-L1 cannot press it and the T cell attacks.'
      : kill && d ? '<b>The T cell attacks, but the drug added little here.</b> PD-L1 was not pressing the brake in the first place.'
      : kill ? '<b>The T cell attacks.</b> Nothing is pressing its brake. In real tumours this rarely lasts: attacking T cells release IFN-γ, which turns PD-L1 on. Flip that switch.'
      : '<b>Brake on.</b> The T cell has found the tumour, but PD-L1 is pressing PD-1, so it stops. Now give the drug.';
  };
  el.querySelectorAll('input').forEach(i => i.addEventListener('change', update));
  update();
};

/* ---------- address + parcel: build a targeted drug ----------
   Status checked 30 December 2026, like the table in topics/pc-drugs.js */
LABS.parcel = function (el) {
  const ADDR = { PSMA: 'on most prostate tumours', STEAP1: 'on most prostate tumours', 'B7-H3': 'on many cancers', DLL3: 'on some neuroendocrine tumours' };
  const LOAD = { beta: ['Radiation, long reach', '#d9822b'], alpha: ['Radiation, short and strong', '#c23b3b'], chemo: ['Chemotherapy', '#2f9e5a'], tcell: ['T cell', '#2f6fb0'] };
  const DRUG = {
    'PSMA beta': ['Pluvicto', 'Approved', 'It carries lutetium-177. The radiation also reaches neighbouring cells.'],
    'PSMA alpha': ['Actinium-225 PSMA-617', 'Phase 3', 'Each hit does more damage but travels only a few cells. One trial gives it after Pluvicto stops working.'],
    'PSMA chemo': ['ABBV-969', 'Phase 1', 'This one reads two addresses, PSMA and STEAP1.'],
    'PSMA tcell': ['VIR-5500', 'Phase 1', 'It wears a mask that is meant to come off inside the tumour, to spare the rest of the body.'],
    'STEAP1 chemo': ['ABBV-969', 'Phase 1', 'This one reads two addresses, STEAP1 and PSMA.'],
    'STEAP1 tcell': ['Xaluritamig', 'Phase 3', 'One end holds STEAP1 and the other holds a T cell.'],
    'B7-H3 alpha': ['AKY-2519', 'Early testing', 'A newer address for actinium-225.'],
    'B7-H3 chemo': ['Ifinatamab deruxtecan', 'Phase 3', 'It is being compared with docetaxel, the standard chemotherapy.'],
    'DLL3 tcell': ['Tarlatamab', 'Phase 1', 'For neuroendocrine tumours, which often lose PSMA. It worked only in some patients, all with DLL3 on their tumour.']
  };
  const pick = (name, title, opts) => `<fieldset class="lab-pick"><legend>${title}</legend>${opts.map(([v, l], i) => `<label><input type="radio" name="${name}" value="${v}" ${i ? '' : 'checked'}><span>${l}</span></label>`).join('')}</fieldset>`;
  el.innerHTML = `
    <p class="lab-title">Try it: build a targeted drug</p>
    ${pick('addr', '1. Pick an address', Object.keys(ADDR).map(k => [k, k]))}
    ${pick('load', '2. Pick a parcel', Object.entries(LOAD).map(([k, v]) => [k, v[0]]))}
    <svg class="parcel" viewBox="20 0 460 170" role="img" aria-label="A drug carrying a parcel to a protein on a tumour cell">
      <circle cx="400" cy="85" r="62" fill="#f3c4d3" stroke="#c2255c" stroke-width="3"/><circle cx="410" cy="85" r="24" fill="#c2255c" opacity=".45"/>
      <path d="M338,85h-26m0,-13v26" stroke="#c2255c" stroke-width="7" stroke-linecap="round" fill="none"/><text class="p-addr dg-text" x="306" y="54" text-anchor="middle" font-size="16" font-weight="700"></text>
      <g class="p-drug"><path d="M130,85h150m0,0l18,-15m-18,15l18,15" stroke="#7c8799" stroke-width="7" stroke-linecap="round" fill="none"/><circle class="p-load" cx="100" cy="85" r="32"/></g>
      <text class="p-name dg-text" x="100" y="146" text-anchor="middle" font-size="16" font-weight="700"></text>
    </svg>
    <p class="lab-say" aria-live="polite"></p>`;
  const v = n => el.querySelector(`[name=${n}]:checked`).value, q = s => el.querySelector(s);
  const update = () => {
    const a = v('addr'), l = v('load'), d = DRUG[`${a} ${l}`];
    q('.p-addr').textContent = a; q('.p-load').setAttribute('fill', LOAD[l][1]);
    q('.p-name').textContent = { beta: 'radiation', alpha: 'radiation', chemo: 'chemo', tcell: 'T cell' }[l];
    q('.lab-say').innerHTML = d ? `<b>${d[0]} · ${d[1]}.</b> ${d[2]}` : `<b>No example in this lesson.</b> ${a} is ${ADDR[a]}. Would this pair make sense to you?`;
  };
  el.querySelectorAll('input').forEach(i => i.addEventListener('change', update));
  update();
};
