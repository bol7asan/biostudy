'use strict';
/* =========================================================
   BioStudy — tiny static study app (no build, no server)
   Topics register themselves via registerTopic({...})
   ========================================================= */

const TOPICS = [];
function registerTopic(topic) { TOPICS.push(topic); }

/* ---------- utilities ---------- */
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const norm = s => String(s).toLowerCase().normalize('NFKD').replace(/[^a-z0-9]/g, '');
const stripTags = s => String(s).replace(/<[^>]*>/g, '');
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

/* ---------- progress (localStorage) ---------- */
const PROGRESS_KEY = 'biostudy.progress.v1';
const Progress = {
  all() { try { return JSON.parse(localStorage.getItem(PROGRESS_KEY)) || {}; } catch (e) { return {}; } },
  get(key) { return this.all()[key]; },
  record(key, score, total) {
    const all = this.all();
    const pct = total ? Math.round((score / total) * 100) : 0;
    const prev = all[key] || { best: 0, attempts: 0 };
    all[key] = { best: Math.max(prev.best, pct), last: pct, attempts: prev.attempts + 1, date: Date.now() };
    try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(all)); } catch (e) { /* storage disabled */ }
    Activity.mark('quiz');
  },
  resetTopic(topicId) {
    const all = this.all();
    Object.keys(all).forEach(k => { if (k.startsWith(topicId + '/')) delete all[k]; });
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(all));
    Activity.resetTopic(topicId);
  }
};
const bKey = (t, b) => `${t.id}/${b.id}`;

function topicStats(t) {
  let done = 0, sum = 0;
  t.branches.forEach(b => { const p = Progress.get(bKey(t, b)); if (p) { done++; sum += p.best; } });
  return { done, avg: done ? Math.round(sum / done) : 0, pct: Math.round((done / t.branches.length) * 100) };
}
function scoreBadge(p) {
  if (!p) return '<span class="badge muted">not taken</span>';
  const cls = p.best >= 80 ? 'good' : p.best >= 50 ? 'ok' : 'low';
  return `<span class="badge ${cls}">best ${p.best}%</span>`;
}

/* ---------- view helpers ---------- */
function setView(html) {
  const el = document.getElementById('app');
  el.innerHTML = html;
  window.scrollTo(0, 0);
  return el;
}
function sidebar(t, activeId) {
  const items = t.branches.map((b, i) => {
    const p = Progress.get(bKey(t, b));
    const mark = p ? (p.best >= 80 ? '<span class="dot good" title="Mastered">✓</span>' : `<span class="dot ok" title="Best score">${p.best}</span>`) : '';
    return `<a class="side-link ${activeId === b.id ? 'active' : ''}" href="#/topic/${t.id}/${b.id}">
      <span class="side-num">${i + 1}</span><span class="side-title">${b.title}</span>${mark}</a>`;
  }).join('');
  const here = t.branches.findIndex(b => b.id === activeId);
  const where = here >= 0 ? `Branch ${here + 1} of ${t.branches.length}` : ({ __review: 'Quick review', __final: 'Final exam' }[activeId] || 'Topic overview');
  return `<aside class="sidebar">
    <button class="side-toggle" aria-expanded="false" onclick="const o=this.parentNode.classList.toggle('open');this.setAttribute('aria-expanded',o)"><span><b>${t.title}</b><small>${where}</small></span></button>
    <a class="side-topic" href="#/topic/${t.id}">${t.title}</a>
    <nav>
      <a class="side-link ${activeId === '__overview' ? 'active' : ''}" href="#/topic/${t.id}"><span class="side-num">★</span><span class="side-title">Topic overview</span></a>
      ${items}
      <a class="side-link review ${activeId === '__review' ? 'active' : ''}" href="#/topic/${t.id}/review"><span class="side-num">↻</span><span class="side-title">Quick review</span></a>
      <a class="side-link exam ${activeId === '__final' ? 'active' : ''}" href="#/topic/${t.id}/final"><span class="side-num">⚑</span><span class="side-title">Final exam</span></a>
    </nav>
  </aside>`;
}
function hydrate(root) {
  // inject generated SVG diagrams
  root.querySelectorAll('[data-diagram]').forEach(fig => {
    const fn = (typeof DIAGRAMS !== 'undefined') && DIAGRAMS[fig.dataset.diagram];
    if (fn && !fig.querySelector('.diagram-svg')) fig.insertAdjacentHTML('afterbegin', `<div class="diagram-svg" title="Click to enlarge">${fn()}</div>`);
  });
  // click-to-enlarge for diagrams and images
  root.querySelectorAll('.diagram-svg, .content img').forEach(el => el.addEventListener('click', () => openLightbox(el)));
  mountLabs(root);
  // collapsible "reveal" boxes are native <details>; nothing to do
}
function buildToc(root) {
  const toc = root.querySelector('#toc');
  const h2s = root.querySelectorAll('.content h2');     // newer lessons use h2 sections, older ones h3
  const heads = h2s.length >= 3 ? h2s : root.querySelectorAll('.content h3');
  if (!toc || heads.length < 3) { if (toc) toc.remove(); return; }
  toc.innerHTML = '<div class="toc-title">On this page</div>' + Array.from(heads).map((h, i) => {
    h.id = 'sec-' + i;
    return `<a data-target="sec-${i}">${h.textContent}</a>`;
  }).join('');
  toc.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    document.getElementById(a.dataset.target).scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));
}
function openLightbox(el) {
  const lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.innerHTML = `<div class="lightbox-inner">${el.outerHTML}</div><button class="lightbox-close" aria-label="Close">✕</button>`;
  const close = () => { lb.remove(); document.removeEventListener('keydown', onKey); };
  const onKey = e => { if (e.key === 'Escape') close(); };
  lb.addEventListener('click', close);
  document.addEventListener('keydown', onKey);
  document.body.appendChild(lb);
}

/* ---------- pages ---------- */
function renderTopic(t) {
  document.title = `${t.title} · BioStudy`;
  const cards = t.branches.map((b, i) => `
    <a class="branch-card" href="#/topic/${t.id}/${b.id}">
      <div class="branch-card-top"><span class="branch-index">${i + 1}</span>${scoreBadge(Progress.get(bKey(t, b)))}</div>
      <h3>${b.title}</h3>
      <p>${b.summary}</p>
      <span class="branch-qcount">${(b.quiz || []).length} quiz questions</span>
    </a>`).join('');
  const s = topicStats(t);
  const el = setView(`<div class="layout">${sidebar(t, '__overview')}
    <section class="main">
      <nav class="crumbs"><a href="#/">Home</a> › <span>${t.title}</span></nav>
      <header class="topic-head">
        <div class="topic-head-art">${ART(t.id)}</div>
        <div><h1>${t.title}</h1><p class="lead">${t.subtitle || ''}</p></div>
      </header>
      <div class="progress-strip">
        <div><strong>${s.done}/${t.branches.length}</strong> branch quizzes taken</div>
        <div><strong>${s.avg}%</strong> average best score</div>
        <button class="btn ghost small" id="resetTopic">Reset progress</button>
      </div>
      ${t.intro ? `<article class="content intro">${t.intro}</article>` : ''}
      <h2 class="section-title">Branches</h2>
      <div class="branch-grid">${cards}
        <a class="branch-card exam" href="#/topic/${t.id}/review">
          <div class="branch-card-top"><span class="branch-index">↻</span><span class="badge muted">${typeof dueCountFor === 'function' ? dueCountFor(t) : 0} cards due</span></div>
          <h3>Quick review</h3><p>Recap, flashcards and a short quiz to refresh earlier branches without rereading.</p>
          <span class="branch-qcount">Recap · flashcards · quick quiz</span>
        </a>
        <a class="branch-card exam" href="#/topic/${t.id}/final">
          <div class="branch-card-top"><span class="branch-index">⚑</span>${scoreBadge(Progress.get(`${t.id}/__final`))}</div>
          <h3>Final exam</h3><p>Mixed questions from every branch, in random order.</p>
          <span class="branch-qcount">${t.branches.reduce((n, b) => n + (b.quiz || []).length, 0)} questions in the pool</span>
        </a>
      </div>
    </section></div>`);
  hydrate(el);
  el.querySelector('#resetTopic').addEventListener('click', () => {
    if (confirm(`Reset all saved quiz scores for "${t.title}"?`)) { Progress.resetTopic(t.id); renderTopic(t); }
  });
}

function renderBranch(t, b, quizMode) {
  document.title = `${b.title} · ${t.title}`;
  const idx = t.branches.indexOf(b);
  const prev = t.branches[idx - 1], next = t.branches[idx + 1];
  const base = `#/topic/${t.id}/${b.id}`;
  const el = setView(`<div class="layout">${sidebar(t, b.id)}
    <section class="main">
      <nav class="crumbs"><a href="#/">Home</a> › <a href="#/topic/${t.id}">${t.title}</a> › <span>${b.title}</span></nav>
      <header class="branch-head">
        <div class="eyebrow">Branch ${idx + 1} of ${t.branches.length}</div>
        <h1>${b.title}</h1>
        <p class="lead">${b.summary}</p>
        <div class="tabs">
          <a class="tab ${quizMode ? '' : 'active'}" href="${base}">Learn</a>
          <a class="tab ${quizMode ? 'active' : ''}" href="${base}/quiz">Quiz <span class="tab-count">${(b.quiz || []).length}</span></a>
        </div>
      </header>
      ${quizMode
        ? '<div id="quiz"></div>'
        : `<div class="toc" id="toc"></div>
           <article class="content">${b.content}</article>
           <div class="cta"><a class="btn primary" href="${base}/quiz">Test yourself on “${b.title}” →</a></div>`}
      <nav class="pager">
        ${prev ? `<a href="#/topic/${t.id}/${prev.id}"><small>← Previous</small>${prev.title}</a>` : '<span></span>'}
        ${next ? `<a class="right" href="#/topic/${t.id}/${next.id}"><small>Next →</small>${next.title}</a>`
               : `<a class="right" href="#/topic/${t.id}/final"><small>Finish →</small>Final exam</a>`}
      </nav>
    </section></div>`);
  hydrate(el);
  if (quizMode) {
    const start = () => runQuiz(el.querySelector('#quiz'), b.quiz || [], {
      key: bKey(t, b),
      onRetry: start,
      reviewHref: base,
      nextHref: next ? `#/topic/${t.id}/${next.id}` : `#/topic/${t.id}/final`,
      nextLabel: next ? `Next branch: ${next.title}` : 'Take the final exam'
    });
    start();
  } else {
    buildToc(el);
    const article = el.querySelector('.content');
    markTerms(article, t, bKey(t, b));
    trackReading(bKey(t, b), article);
    landJump(bKey(t, b), article);
  }
}

function renderFinal(t) {
  document.title = `Final exam · ${t.title}`;
  const pool = [];
  t.branches.forEach(b => (b.quiz || []).forEach(q => pool.push({ ...q, branch: b.title })));
  const el = setView(`<div class="layout">${sidebar(t, '__final')}
    <section class="main">
      <nav class="crumbs"><a href="#/">Home</a> › <a href="#/topic/${t.id}">${t.title}</a> › <span>Final exam</span></nav>
      <header class="branch-head"><div class="eyebrow">Mixed review</div><h1>Final exam</h1>
        <p class="lead">Random questions drawn from all ${t.branches.length} branches (${pool.length} in the pool).</p></header>
      <div id="quiz"><div class="quiz-card start">
        <h3>How many questions?</h3>
        <div class="choice-row">
          ${[10, 20, 30].filter(n => n < pool.length).map(n => `<button class="btn" data-n="${n}">${n}</button>`).join('')}
          <button class="btn primary" data-n="${pool.length}">All ${pool.length}</button>
        </div>
        <p class="muted">${scoreBadge(Progress.get(`${t.id}/__final`))}</p>
      </div></div>
    </section></div>`);
  const box = el.querySelector('#quiz');
  const start = n => runQuiz(box, shuffle(pool).slice(0, n), {
    key: `${t.id}/__final`, onRetry: () => start(n), reviewHref: `#/topic/${t.id}`,
    nextHref: `#/topic/${t.id}`, nextLabel: 'Back to topic overview'
  });
  box.querySelectorAll('[data-n]').forEach(btn => btn.addEventListener('click', () => start(+btn.dataset.n)));
}

/* ---------- quiz engine ----------
   Question types:
   { type:'mcq',   q, options:[...], answer: index, explain }
   { type:'multi', q, options:[...], answer:[indices], explain }
   { type:'tf',    q, answer:true|false, explain }
   { type:'fill',  q, answer:['accepted', 'variants'], explain }
   { type:'order', q, items:[in correct order], explain }
   { type:'match', q, pairs:[[left,right],...], explain }
   Optional: noShuffle:true (keep option order)
------------------------------------ */
const TYPE_LABEL = { mcq: 'Multiple choice', multi: 'Select all that apply', tf: 'True / False', fill: 'Short answer', order: 'Put in order', match: 'Matching' };

function prepareQuestion(q) {
  const p = { ...q, origType: q.type };
  if (q.type === 'tf') { p.type = 'mcq'; p.options = ['True', 'False']; p.answer = q.answer ? 0 : 1; p.isTF = true; p.noShuffle = true; }
  if ((p.type === 'mcq' || p.type === 'multi') && !p.noShuffle) {
    const order = shuffle(q.options.map((_, i) => i));
    p.options = order.map(i => q.options[i]);
    p.answer = p.type === 'mcq' ? order.indexOf(q.answer) : q.answer.map(a => order.indexOf(a));
  }
  if (p.type === 'order') {
    p.correct = q.items.slice();
    let s; do { s = shuffle(q.items); } while (q.items.length > 1 && s.every((x, i) => x === q.items[i]));
    p.current = s;
  }
  if (p.type === 'match') p.rights = shuffle(q.pairs.map(x => x[1]));
  return p;
}

function correctAnswerHTML(q) {
  switch (q.type) {
    case 'mcq': return q.options[q.answer];
    case 'multi': return q.answer.map(i => q.options[i]).join('; ');
    case 'fill': return q.answer[0];
    case 'order': return '<ol>' + q.correct.map(x => `<li>${x}</li>`).join('') + '</ol>';
    case 'match': return '<ul>' + q.pairs.map(p => `<li>${p[0]} → <b>${p[1]}</b></li>`).join('') + '</ul>';
  }
  return '';
}

function runQuiz(container, questions, opts) {
  if (!questions.length) { container.innerHTML = '<div class="quiz-card"><p>No questions yet for this branch.</p></div>'; return; }
  const qs = questions.map(prepareQuestion);
  let i = 0, score = 0;
  const missed = [];

  function show() {
    if (i >= qs.length) return finish();
    const q = qs[i];
    const selected = new Set();
    let answered = false;

    container.innerHTML = `
      <div class="quiz-card">
        <div class="quiz-top">
          <span>Question ${i + 1} / ${qs.length}</span>
          <span class="qtype">${q.branch ? `<span class="qbranch">${q.branch}</span>` : ''}${TYPE_LABEL[q.origType]}</span>
        </div>
        <div class="qprogress"><div style="width:${(i / qs.length) * 100}%"></div></div>
        <h3 class="qtext">${q.q}</h3>
        <div class="qbody">${questionBody(q)}</div>
        <div class="feedback" hidden></div>
        <div class="quiz-actions">
          <span class="score-pill">Score: ${score}/${i}</span>
          <button class="btn primary check" ${q.type === 'order' ? '' : 'disabled'}>Check answer</button>
        </div>
      </div>`;

    const checkBtn = container.querySelector('.check');
    const fb = container.querySelector('.feedback');

    // --- bindings per type
    if (q.type === 'mcq' || q.type === 'multi') {
      container.querySelectorAll('.opt').forEach(btn => btn.addEventListener('click', () => {
        if (answered) return;
        const k = +btn.dataset.i;
        if (q.type === 'mcq') {
          selected.clear(); selected.add(k);
          container.querySelectorAll('.opt').forEach(x => x.classList.toggle('selected', +x.dataset.i === k));
        } else {
          selected.has(k) ? selected.delete(k) : selected.add(k);
          btn.classList.toggle('selected');
        }
        checkBtn.disabled = selected.size === 0;
      }));
    }
    if (q.type === 'fill') {
      const inp = container.querySelector('.fill');
      inp.focus();
      inp.addEventListener('input', () => { checkBtn.disabled = !inp.value.trim(); });
    }
    if (q.type === 'order') {
      const list = container.querySelector('.order-list');
      list.addEventListener('click', e => {
        const mv = e.target.closest('.mv'); if (!mv || answered) return;
        const from = +mv.closest('li').dataset.i, to = from + (+mv.dataset.d);
        if (to < 0 || to >= q.current.length) return;
        [q.current[from], q.current[to]] = [q.current[to], q.current[from]];
        list.innerHTML = orderItems(q);
      });
    }
    if (q.type === 'match') {
      const sels = container.querySelectorAll('.match select');
      sels.forEach(s => s.addEventListener('change', () => { checkBtn.disabled = Array.from(sels).some(x => x.value === ''); }));
    }

    function evaluate() {
      if (q.type === 'mcq') {
        const ok = selected.has(q.answer);
        container.querySelectorAll('.opt').forEach(b => {
          const k = +b.dataset.i;
          if (k === q.answer) b.classList.add('correct'); else if (selected.has(k)) b.classList.add('wrong');
        });
        return ok;
      }
      if (q.type === 'multi') {
        const ans = new Set(q.answer);
        const ok = ans.size === selected.size && [...ans].every(a => selected.has(a));
        container.querySelectorAll('.opt').forEach(b => {
          const k = +b.dataset.i;
          if (ans.has(k)) b.classList.add(selected.has(k) ? 'correct' : 'missed'); else if (selected.has(k)) b.classList.add('wrong');
        });
        return ok;
      }
      if (q.type === 'fill') {
        const inp = container.querySelector('.fill');
        const v = norm(inp.value);
        const ok = q.answer.some(a => norm(a) === v);
        inp.classList.add(ok ? 'correct' : 'wrong'); inp.disabled = true;
        return ok;
      }
      if (q.type === 'order') {
        const lis = container.querySelectorAll('.order-list li');
        let ok = true;
        q.current.forEach((it, k) => { const good = it === q.correct[k]; ok = ok && good; lis[k].classList.add(good ? 'correct' : 'wrong'); });
        container.querySelectorAll('.mv').forEach(b => b.disabled = true);
        return ok;
      }
      if (q.type === 'match') {
        let ok = true;
        container.querySelectorAll('.match select').forEach(s => {
          const k = +s.dataset.i;
          const good = q.rights[+s.value] === q.pairs[k][1];
          ok = ok && good;
          s.closest('.match-row').classList.add(good ? 'correct' : 'wrong');
          s.disabled = true;
        });
        return ok;
      }
      return false;
    }

    function check() {
      if (answered) { i++; return show(); }
      if (checkBtn.disabled) return;
      answered = true;
      const ok = evaluate();
      if (ok) score++; else missed.push(q);
      const showAnswer = !ok && ['fill', 'order', 'match'].includes(q.type);
      fb.hidden = false;
      fb.className = 'feedback ' + (ok ? 'ok' : 'bad');
      fb.innerHTML = `<div class="fb-title">${ok ? '✓ Correct!' : '✗ Not quite.'}</div>
        ${showAnswer ? `<div class="fb-answer"><b>Correct answer:</b> ${correctAnswerHTML(q)}</div>` : ''}
        ${q.explain ? `<div class="fb-explain">${q.explain}</div>` : ''}`;
      container.querySelector('.score-pill').textContent = `Score: ${score}/${i + 1}`;
      checkBtn.textContent = i === qs.length - 1 ? 'See results' : 'Next question →';
      checkBtn.disabled = false;
      checkBtn.focus();
    }
    checkBtn.addEventListener('click', check);

    // keyboard: Enter = check/next, 1-9 = choose option
    container.onkeydown = null;
    document.onkeydown = e => {
      if (!document.body.contains(checkBtn)) { document.onkeydown = null; return; }
      if (e.target.tagName === 'SELECT') return;
      if (e.key === 'Enter') { e.preventDefault(); check(); return; }
      if (e.target.tagName === 'INPUT') return;
      const n = parseInt(e.key, 10);
      if (!answered && n >= 1 && (q.type === 'mcq' || q.type === 'multi')) {
        const btn = container.querySelector(`.opt[data-i="${n - 1}"]`); if (btn) btn.click();
      }
    };
  }

  function finish() {
    document.onkeydown = null;
    const pct = Math.round((score / qs.length) * 100);
    if (opts.key) Progress.record(opts.key, score, qs.length);
    const msg = pct === 100 ? 'Perfect score!' : pct >= 80 ? 'Great work. You know this branch well.' : pct >= 50 ? 'Good progress. Review the misses below.' : 'Worth another read. Review the notes and try again.';
    const deg = Math.round(pct * 3.6);
    container.innerHTML = `
      <div class="quiz-card result">
        <div class="ring" style="--deg:${deg}deg"><div><b>${pct}%</b><small>${score}/${qs.length}</small></div></div>
        <h3>${msg}</h3>
        <div class="result-actions">
          <button class="btn primary" id="retry">↻ Retry quiz</button>
          <a class="btn" href="${opts.reviewHref}">Review notes</a>
          <a class="btn ghost" href="${opts.nextHref}">${opts.nextLabel} →</a>
        </div>
      </div>
      ${missed.length ? `<h3 class="section-title">Review your ${missed.length} missed question${missed.length > 1 ? 's' : ''}</h3>
        <div class="missed">${missed.map(q => `
          <div class="missed-item">
            ${q.branch ? `<div class="qbranch">${q.branch}</div>` : ''}
            <div class="missed-q">${q.q}</div>
            <div class="missed-a"><b>Answer:</b> ${correctAnswerHTML(q)}</div>
            ${q.explain ? `<div class="missed-e">${q.explain}</div>` : ''}
          </div>`).join('')}</div>` : ''}`;
    container.querySelector('#retry').addEventListener('click', opts.onRetry);
    container.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  show();
}

function orderItems(q) {
  return q.current.map((it, k) => `<li data-i="${k}"><span class="order-pos">${k + 1}</span><span class="order-text">${it}</span>
    <span class="order-btns"><button class="mv" data-d="-1" title="Move up" ${k === 0 ? 'disabled' : ''}>▲</button><button class="mv" data-d="1" title="Move down" ${k === q.current.length - 1 ? 'disabled' : ''}>▼</button></span></li>`).join('');
}

function questionBody(q) {
  switch (q.type) {
    case 'mcq':
    case 'multi':
      return `<div class="options ${q.isTF ? 'tf' : ''}">${q.options.map((o, k) => `
        <button class="opt" data-i="${k}"><span class="opt-key">${q.isTF ? (k ? '✗' : '✓') : (q.type === 'multi' ? '☐' : String.fromCharCode(65 + k))}</span><span class="opt-text">${o}</span></button>`).join('')}</div>`;
    case 'fill':
      return '<input class="fill" type="text" placeholder="Type your answer, then press Enter" autocomplete="off" spellcheck="false">';
    case 'order':
      return `<ol class="order-list">${orderItems(q)}</ol>`;
    case 'match':
      return `<div class="match">${q.pairs.map((p, k) => `
        <div class="match-row"><div class="match-left">${p[0]}</div>
          <select data-i="${k}"><option value="">Choose…</option>${q.rights.map((r, ri) => `<option value="${ri}">${stripTags(r)}</option>`).join('')}</select></div>`).join('')}</div>`;
  }
  return '';
}

/* ---------- router ---------- */
function route() {
  const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  READING = null;
  document.onkeydown = null;
  const t = parts[0] === 'topic' && TOPICS.find(x => x.id === parts[1]);
  const root = document.documentElement.style;            // each topic's pages take its colour
  if (t && t.color) root.setProperty('--accent', t.color); else root.removeProperty('--accent');
  if (parts[0] === 'today') return renderToday();
  if (parts[0] === 'map') return renderMap(parts[1]);
  if (parts[0] === 'topic') {
    if (t) {
      if (parts[2] === 'final') return renderFinal(t);
      if (parts[2] === 'review') return renderReview(t, parts[3]);
      const b = parts[2] && t.branches.find(x => x.id === parts[2]);
      if (b) return renderBranch(t, b, parts[3] === 'quiz');
      return renderTopic(t);
    }
  }
  renderHome(parts[0] === 'deck' ? parts[1] : null);
}

/* ---------- theme ---------- */
function toggleTheme() {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem('biostudy.theme', next); } catch (e) { }
}

function startApp() {
  window.addEventListener('hashchange', route);
  const tb = document.getElementById('themeToggle');
  if (tb) tb.addEventListener('click', toggleTheme);
  document.getElementById('searchOpen').addEventListener('click', () => openSearch());
  route();
}
