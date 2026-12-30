'use strict';
/* =========================================================
   Review mode: Recap, Flashcards (spaced repetition), Quick quiz
   Cards come from a branch's optional  cards: [[front, back], ...] or [{front, back}, ...]
   If a branch has none, they are generated from its quiz questions.
   ========================================================= */
const CARDS_KEY = 'biostudy.cards.v1';
const BOX_DAYS = [0, 0, 1, 3, 7, 16];      // days until due, indexed by box
const REVIEW_SEL = {};                     // topicId -> Set of branch ids included

const CardStore = {
  all() { try { return JSON.parse(localStorage.getItem(CARDS_KEY)) || {}; } catch (e) { return {}; } },
  put(all) { try { localStorage.setItem(CARDS_KEY, JSON.stringify(all)); } catch (e) { /* storage off */ } },
  grade(id, good) {
    const all = this.all();
    if (!all[id]) Activity.mark('fresh');
    Activity.mark('card');
    const cur = all[id] || { box: 1 };
    const box = good ? Math.min(5, cur.box + 1) : 1;
    all[id] = { box, due: Date.now() + BOX_DAYS[box] * 86400000 };
    this.put(all);
  },
  reset(prefix) {
    const all = this.all();
    Object.keys(all).forEach(k => { if (k.startsWith(prefix)) delete all[k]; });
    this.put(all);
  }
};

function buildCards(t, b) {
  if (b.cards && b.cards.length) {
    return b.cards.map((c, i) => ({ id: `${t.id}/${b.id}/${i}`, front: Array.isArray(c) ? c[0] : c.front, back: Array.isArray(c) ? c[1] : c.back, branch: b.title }));
  }
  return (b.quiz || []).map((q, i) => {
    const p = prepareQuestion(q);
    let front = q.q;
    if (q.type === 'tf') front += '<div class="muted card-sub">True or false?</div>';
    if (q.type === 'mcq' || q.type === 'multi') front += '<ul class="card-opts">' + q.options.map(o => `<li>${o}</li>`).join('') + '</ul>';
    const ans = q.type === 'tf' ? (q.answer ? 'True' : 'False') : correctAnswerHTML(p);
    return { id: `${t.id}/${b.id}/q${i}`, front, back: ans + (q.explain ? `<div class="fb-explain">${q.explain}</div>` : ''), branch: b.title };
  });
}

function whenText(ts) {
  const m = Math.max(1, Math.round((ts - Date.now()) / 60000));
  if (m < 60) return `in ${m} min`;
  const h = Math.round(m / 60);
  if (h < 24) return `in ${h} hour${h > 1 ? 's' : ''}`;
  const d = Math.round(h / 24);
  return `in ${d} day${d > 1 ? 's' : ''}`;
}

function dueCountFor(t) {
  const store = CardStore.all(), now = Date.now();
  let n = 0;
  t.branches.forEach(b => buildCards(t, b).forEach(c => { if (!store[c.id] || store[c.id].due <= now) n++; }));
  return n;
}

/* ---------- page ---------- */
function renderReview(t, mode) {
  mode = ['recap', 'flashcards', 'quiz'].includes(mode) ? mode : 'recap';
  document.title = `Review · ${t.title}`;
  const sel = REVIEW_SEL[t.id] || (REVIEW_SEL[t.id] = new Set(t.branches.map(b => b.id)));
  const base = `#/topic/${t.id}/review`;
  const due = dueCountFor(t);
  const chips = t.branches.map((b, i) =>
    `<button class="chip ${sel.has(b.id) ? 'on' : ''}" data-id="${b.id}">${i + 1}. ${b.title}</button>`).join('');
  const el = setView(`<div class="layout">${sidebar(t, '__review')}
    <section class="main">
      <nav class="crumbs"><a href="#/">Topics</a> › <a href="#/topic/${t.id}">${t.title}</a> › <span>Review</span></nav>
      <header class="branch-head">
        <div class="eyebrow">Quick review</div>
        <h1>Review</h1>
        <p class="lead">Refresh what you have learned without rereading the full notes.</p>
        <div class="tabs">
          <a class="tab ${mode === 'recap' ? 'active' : ''}" href="${base}/recap">Recap</a>
          <a class="tab ${mode === 'flashcards' ? 'active' : ''}" href="${base}/flashcards">Flashcards ${due ? `<span class="tab-count">${due} due</span>` : ''}</a>
          <a class="tab ${mode === 'quiz' ? 'active' : ''}" href="${base}/quiz">Quick quiz</a>
        </div>
      </header>
      <div class="chips-label">Include these branches:</div>
      <div class="chips" id="chips">${chips}</div>
      <div id="rv"></div>
    </section></div>`);
  const rv = el.querySelector('#rv');
  const draw = () => {
    if (mode === 'recap') drawRecap(rv, t, sel);
    else if (mode === 'flashcards') drawCards(rv, t, sel);
    else drawQuick(rv, t, sel);
  };
  el.querySelectorAll('.chip').forEach(chip => chip.addEventListener('click', () => {
    const id = chip.dataset.id;
    if (sel.has(id)) { if (sel.size > 1) sel.delete(id); } else sel.add(id);
    el.querySelectorAll('.chip').forEach(c => c.classList.toggle('on', sel.has(c.dataset.id)));
    draw();
  }));
  draw();
}

/* ---------- recap ---------- */
function extractRecap(b) {
  const doc = new DOMParser().parseFromString('<div>' + b.content + '</div>', 'text/html');
  const grab = node => { const c = node.cloneNode(true); c.querySelectorAll('.callout-title').forEach(x => x.remove()); return c.innerHTML; };
  const keys = doc.querySelectorAll('.callout.key');
  // the closing "Key points" box: the last one holding a list or table of points, else the last one
  const key = Array.from(keys).reverse().find(k => k.querySelectorAll('li, tr').length >= 4) || keys[keys.length - 1] || null;
  return { key: key ? grab(key) : '', tips: Array.from(doc.querySelectorAll('.callout.tip')).map(grab) };
}

function drawRecap(rv, t, sel) {
  const html = t.branches.map((b, i) => ({ b, i })).filter(x => sel.has(x.b.id)).map(({ b, i }) => {
    const r = extractRecap(b);
    return `<article class="recap-card">
      <div class="recap-head"><span class="branch-index">${i + 1}</span><h3>${b.title}</h3>
        <a class="btn small ghost" href="#/topic/${t.id}/${b.id}">Full notes →</a></div>
      <div class="recap-body">${r.key || `<p>${b.summary}</p>`}</div>
      ${r.tips.map(x => `<div class="callout tip"><span class="callout-title">🧠 Memory tip</span>${x.replace(/^\s*🧠[^<]*(<br>)?/, '')}</div>`).join('')}
    </article>`;
  }).join('');
  rv.innerHTML = html + `<p class="muted" style="margin-top:14px">Next step: try the <a href="#/topic/${t.id}/review/flashcards">flashcards</a> to check that it stuck.</p>`;
}

/* ---------- flashcards ---------- */
function drawCards(rv, t, sel) {
  const cards = [];
  t.branches.forEach(b => { if (sel.has(b.id)) buildCards(t, b).forEach(c => cards.push(c)); });
  const store = CardStore.all(), now = Date.now();
  const due = cards.filter(c => !store[c.id] || store[c.id].due <= now);
  const nNew = cards.filter(c => !store[c.id]).length;
  const known = cards.filter(c => store[c.id] && store[c.id].box >= 4).length;
  const upcoming = cards.filter(c => store[c.id] && store[c.id].due > now).map(c => store[c.id].due).sort((a, b) => a - b)[0];
  const msg = due.length
    ? 'Read the question, say the answer to yourself, then flip. “Again” brings a card back soon. “Good” pushes it further out (1, 3, 7, then 16 days).'
    : (upcoming ? `You are all caught up. The next card is due ${whenText(upcoming)}.` : 'No cards in the selected branches.');
  rv.innerHTML = `<div class="quiz-card start">
    <h3>Flashcards</h3>
    <div class="fc-stats">
      <div><b>${due.length}</b><span>due now</span></div><div><b>${nNew}</b><span>new</span></div>
      <div><b>${known}</b><span>well known</span></div><div><b>${cards.length}</b><span>total</span></div>
    </div>
    <p class="muted">${msg}</p>
    <div class="choice-row">
      ${due.length ? `<button class="btn primary" id="fcStart">Start ${due.length} card${due.length > 1 ? 's' : ''}</button>` : ''}
      ${cards.length ? `<button class="btn" id="fcAll">Practice all ${cards.length} (shuffled)</button>` : ''}
      <button class="btn ghost small" id="fcReset">Reset card progress</button>
    </div></div>`;
  const back = () => drawCards(rv, t, sel);
  const s = rv.querySelector('#fcStart'), a = rv.querySelector('#fcAll');
  if (s) s.addEventListener('click', () => runCards(rv, shuffle(due), back));
  if (a) a.addEventListener('click', () => runCards(rv, shuffle(cards), back));
  rv.querySelector('#fcReset').addEventListener('click', () => {
    if (confirm('Reset flashcard progress for this topic?')) { CardStore.reset(t.id + '/'); back(); }
  });
}

function runCards(rv, deck, back, backLabel = 'Back to flashcards') {
  const queue = deck.slice(), total = queue.length;
  let done = 0, again = 0;
  function show() {
    if (!queue.length) return finish();
    const c = queue[0];
    let flipped = false;
    rv.innerHTML = `<div class="quiz-card">
      <div class="quiz-top"><span>Card ${Math.min(done + 1, total)} of ${total}</span><span class="qtype"><span class="qbranch">${c.branch}</span></span></div>
      <div class="qprogress"><div style="width:${(done / total) * 100}%"></div></div>
      <div class="fcard" id="fc">
        <div class="fc-front">${c.front}</div>
        <div class="fc-back" hidden>${c.back}</div>
        <div class="fc-hint">Click or press Space to reveal the answer</div>
      </div>
      <div class="fc-actions" hidden>
        <button class="btn bad" id="fcAgain">↺ Again <kbd>1</kbd></button>
        <button class="btn good" id="fcGood">✓ Good <kbd>2</kbd></button>
      </div></div>`;
    const fc = rv.querySelector('#fc'), actions = rv.querySelector('.fc-actions');
    const flip = () => {
      if (flipped) return;
      flipped = true;
      fc.querySelector('.fc-back').hidden = false;
      fc.querySelector('.fc-hint').hidden = true;
      fc.classList.add('flipped');
      actions.hidden = false;
    };
    const grade = good => {
      CardStore.grade(c.id, good);
      queue.shift();
      if (good) done++; else { again++; queue.push(c); }
      show();
    };
    fc.addEventListener('click', flip);
    rv.querySelector('#fcAgain').addEventListener('click', () => grade(false));
    rv.querySelector('#fcGood').addEventListener('click', () => grade(true));
    document.onkeydown = e => {
      if (!document.body.contains(fc)) { document.onkeydown = null; return; }
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flip(); }
      else if (flipped && e.key === '1') grade(false);
      else if (flipped && e.key === '2') grade(true);
    };
  }
  function finish() {
    document.onkeydown = null;
    rv.innerHTML = `<div class="quiz-card result">
      <div class="ring" style="--deg:360deg"><div><b>✓</b><small>${total} cards</small></div></div>
      <h3>Session complete</h3>
      <p class="muted">${again ? `${again} card${again > 1 ? 's' : ''} needed another look, and they will come back sooner.` : 'You got every card on the first try.'}</p>
      <div class="result-actions"><button class="btn primary" id="fcBack">${backLabel}</button></div></div>`;
    rv.querySelector('#fcBack').addEventListener('click', back);
  }
  show();
}

/* ---------- quick quiz ---------- */
function drawQuick(rv, t, sel) {
  const pool = [];
  t.branches.forEach(b => { if (sel.has(b.id)) (b.quiz || []).forEach(q => pool.push({ ...q, branch: b.title })); });
  const sizes = [5, 10].filter(n => n < pool.length);
  rv.innerHTML = `<div class="quiz-card start">
    <h3>Quick quiz</h3>
    <p class="muted">A short random mix from the branches selected above. Scores here are not saved, so it is safe practice.</p>
    <div class="choice-row">
      ${sizes.map(n => `<button class="btn" data-n="${n}">${n} questions</button>`).join('')}
      <button class="btn primary" data-n="${pool.length}">All ${pool.length}</button>
    </div></div>`;
  const start = n => runQuiz(rv, shuffle(pool).slice(0, n), {
    key: null, onRetry: () => start(n),
    reviewHref: `#/topic/${t.id}/review/recap`,
    nextHref: `#/topic/${t.id}/review/flashcards`, nextLabel: 'Practice flashcards'
  });
  rv.querySelectorAll('[data-n]').forEach(btn => btn.addEventListener('click', () => start(+btn.dataset.n)));
}
