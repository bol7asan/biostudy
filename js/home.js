'use strict';
/* =========================================================
   Home page, study activity, and the daily flashcard session
   ========================================================= */
const ACTIVITY_KEY = 'biostudy.activity.v1';
const NEW_PER_DAY = 10;      // unseen cards introduced per day in "Today's cards"
const PASS = 80;             // quiz score that counts as solid

/* Home page decks. A new topic goes in one of these lists; anything unlisted lands in "More". */
const GROUPS = [
  { id: 'foundations', title: 'Foundations', note: 'How cells work. Start here.', topics: ['immunology', 'chromatin'] },
  { id: 'cancer', title: 'Cancer research', note: 'What your labs study.', topics: ['prostate-cancer', 'raldh', 'immunotherapy'] },
  { id: 'bench', title: 'At the bench', note: 'Planning and judging experiments.', topics: ['wetlab'] },
  { id: 'ml', title: 'Machine learning', note: 'From first principles to AI for biology.', topics: ['ml'] }
];
const BUILDS_ON = { immunotherapy: 'immunology', raldh: 'immunology' };
function groupedTopics() {
  const find = id => TOPICS.find(t => t.id === id), listed = GROUPS.flatMap(g => g.topics);
  const out = GROUPS.map(g => ({ ...g, topics: g.topics.map(find).filter(Boolean) }));
  const rest = TOPICS.filter(t => !listed.includes(t.id));
  if (rest.length) out.push({ id: 'more', title: 'More', note: '', topics: rest });
  return out.filter(g => g.topics.length);
}

const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const daysAgo = n => { const d = new Date(); d.setDate(d.getDate() - n); return d; };
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : (word.endsWith('ch') ? 'es' : 's')}`;

const Activity = {
  /* { last: 'topic/branch', read: { key: {pos, max, date} }, days: { '2026-01-31': {quiz, card, fresh} } } */
  all() {
    let a; try { a = JSON.parse(localStorage.getItem(ACTIVITY_KEY)); } catch (e) { /* storage off */ }
    return Object.assign({ last: null, read: {}, days: {} }, a);
  },
  put(a) { try { localStorage.setItem(ACTIVITY_KEY, JSON.stringify(a)); } catch (e) { /* storage off */ } },
  mark(kind) {                                   // 'quiz' | 'card' | 'fresh'
    const a = this.all(), k = dayKey(), d = a.days[k] || (a.days[k] = {});
    d[kind] = (d[kind] || 0) + 1;
    this.put(a);
  },
  open(key) {
    const a = this.all();
    a.last = key;
    a.read[key] = Object.assign({ pos: 0, max: 0 }, a.read[key], { date: Date.now() });
    this.put(a);
  },
  position(key, pos) {
    const a = this.all(), r = a.read[key];
    if (!r) return;
    r.pos = pos; r.max = Math.max(r.max, pos);
    this.put(a);
  },
  resetTopic(id) {
    const a = this.all();
    Object.keys(a.read).forEach(k => { if (k.startsWith(id + '/')) delete a.read[k]; });
    if (a.last && a.last.startsWith(id + '/')) a.last = null;
    this.put(a);
  },
  /* consecutive study days, ending today or yesterday */
  streak() {
    const { days } = this.all();
    let n = 0, i = days[dayKey()] ? 0 : 1;
    while (days[dayKey(daysAgo(i))]) { n++; i++; }
    return n;
  }
};

/* ---------- remember the reading position in a lesson ---------- */
let READING = null, RESUME = null;
function trackReading(key, article) {
  READING = { key, article };
  Activity.open(key);
  if (RESUME === key) {
    const pos = Activity.all().read[key].pos;
    const top = article.getBoundingClientRect().top + window.scrollY;
    window.scrollTo(0, Math.max(0, top + pos * article.offsetHeight - window.innerHeight));
  }
  RESUME = null;
}
let readTimer = null;
window.addEventListener('scroll', () => {
  if (!READING || readTimer) return;
  readTimer = setTimeout(() => {
    readTimer = null;
    if (!READING || !document.body.contains(READING.article)) return;
    const r = READING.article.getBoundingClientRect();
    Activity.position(READING.key, Math.min(1, Math.max(0, (window.innerHeight - r.top) / r.height)));
  }, 250);
}, { passive: true });

function findBranch(key) {
  const [tid, bid] = String(key || '').split('/');
  const t = TOPICS.find(x => x.id === tid), b = t && t.branches.find(x => x.id === bid);
  return b ? { t, b, i: t.branches.indexOf(b) } : null;
}
const isStarted = (a, t, b) => !!(a.read[bKey(t, b)] || Progress.get(bKey(t, b)));

/* ---------- what to do next ---------- */
function nextStep() {
  const a = Activity.all();
  let at = findBranch(a.last);
  if (!at) {                                    // no reading history yet: use the latest quiz, if any
    const p = Progress.all();
    const latest = Object.keys(p).filter(findBranch).sort((x, y) => p[y].date - p[x].date)[0];
    at = findBranch(latest);
  }
  if (!at) {
    const t = groupedTopics()[0].topics[0];
    return { t, b: t.branches[0], i: 0, label: 'Start here', action: 'Open the first lesson', href: `#/topic/${bKey(t, t.branches[0])}` };
  }
  const { t, b, i } = at, key = bKey(t, b), r = a.read[key], quiz = Progress.get(key);
  if (r && r.max < .9 && !quiz) {
    const pct = Math.round(r.pos * 100);
    return { ...at, label: 'Continue reading', note: pct >= 10 ? `${pct}% of the way through` : '', action: 'Keep reading', href: `#/topic/${key}`, resume: key };
  }
  if (!quiz) return { ...at, label: 'Finished reading', note: 'Check what stuck', action: `Take the quiz`, href: `#/topic/${key}/quiz` };
  const nb = t.branches[i + 1];
  if (nb) {
    const started = a.read[bKey(t, nb)];
    return { t, b: nb, i: i + 1, label: 'Next lesson', action: started ? 'Keep reading' : 'Start this lesson', href: `#/topic/${bKey(t, nb)}`, resume: started ? bKey(t, nb) : null };
  }
  if (t.branches.length < 2 || Progress.get(`${t.id}/__final`)) {      // nothing left here: suggest an untouched topic
    const other = groupedTopics().flatMap(g => g.topics).find(x => !x.branches.some(y => isStarted(a, x, y)));
    if (other) return { t: other, b: other.branches[0], i: 0, label: 'Try a new topic', action: 'Start this lesson', href: `#/topic/${bKey(other, other.branches[0])}` };
  }
  return { t, b: { title: 'Final exam' }, i: null, label: 'Topic finished', note: `Every branch of ${t.title}, mixed together`, action: 'Take the final exam', href: `#/topic/${t.id}/final` };
}

/* ---------- today's cards: due reviews from every topic, plus a few new ones ---------- */
function dailyDeck() {
  const a = Activity.all(), store = CardStore.all(), now = Date.now();
  const review = [], fresh = [];
  let next = Infinity, started = 0;
  TOPICS.forEach(t => t.branches.forEach(b => {
    const open = isStarted(a, t, b);
    if (open) started++;
    buildCards(t, b).forEach(c => {
      const s = store[c.id];
      if (s) { if (s.due <= now) review.push(c); else next = Math.min(next, s.due); }
      else if (open) fresh.push(c);
      c.branch = `${t.title} · ${b.title}`;
    });
  }));
  const left = Math.max(0, NEW_PER_DAY - ((a.days[dayKey()] || {}).fresh || 0));
  return { review, fresh: fresh.slice(0, left), waiting: Math.max(0, fresh.length - left), next, started };
}

function weakBranches() {
  return TOPICS.flatMap(t => t.branches.map((b, i) => ({ t, b, i, p: Progress.get(bKey(t, b)) })))
    .filter(x => x.p && x.p.best < PASS).sort((x, y) => x.p.best - y.p.best).slice(0, 3);
}

/* ---------- home ---------- */
function branchPips(t) {
  return `<div class="pips" aria-hidden="true">${t.branches.map(b => {
    const p = Progress.get(bKey(t, b));
    return `<i class="${p ? (p.best >= PASS ? 'full' : 'half') : ''}"></i>`;
  }).join('')}</div>`;
}

/* a deck: front card for the group, with the other topics' cards peeking out behind it */
function deckHTML(g) {
  const colour = t => t.color || '#0f766e';
  const behind = g.topics.slice(1, 4).map((t, k) => `<i class="deck-back" style="--accent:${colour(t)};--k:${k + 1}"></i>`).reverse().join('');
  const inner = `${behind}<span class="deck-front">
      <span class="topic-art">${ART(g.topics[0].id)}</span>
      <span class="deck-body">
        <strong class="deck-title">${g.title}</strong>
        <span class="deck-note">${g.note}</span>
        <span class="deck-topics">${g.topics.map(t => `<span style="--accent:${colour(t)}">${t.title}</span>`).join('')}</span>
      </span>
    </span>`;
  const attrs = `class="deck" style="--accent:${colour(g.topics[0])};--n:${Math.min(3, g.topics.length - 1)}"`;
  return g.topics.length === 1                    // a deck of one goes straight to its topic
    ? `<a ${attrs} href="#/topic/${g.topics[0].id}">${inner}</a>`
    : `<button ${attrs} type="button" data-deck="${g.id}" aria-expanded="false" aria-controls="tray">${inner}</button>`;
}

function wireDecks(root, cardHTML, openId) {
  const wrap = root.querySelector('.decks'), groups = groupedTopics();
  const tray = document.createElement('div');
  tray.id = 'tray'; tray.className = 'tray';
  let current = null;
  /* the tray sits under the row that holds the open deck, whatever the screen width */
  const place = () => {
    tray.remove();
    const row = Array.from(wrap.children).filter(d => Math.abs(d.offsetTop - current.offsetTop) < 4);
    row[row.length - 1].after(tray);
  };
  const close = () => {
    if (current) current.setAttribute('aria-expanded', 'false');
    current = null; tray.remove();
    history.replaceState(null, '', '#/');
  };
  const open = (deck, animate) => {
    if (current) current.setAttribute('aria-expanded', 'false');
    current = deck;
    deck.setAttribute('aria-expanded', 'true');
    tray.innerHTML = groups.find(g => g.id === deck.dataset.deck).topics.map(cardHTML).join('');
    place();
    history.replaceState(null, '', `#/deck/${deck.dataset.deck}`);     // Back from a topic returns to the open deck
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (animate && !calm) {
      const from = deck.getBoundingClientRect();
      Array.from(tray.children).forEach((c, k) => {
        const to = c.getBoundingClientRect();
        const dx = from.left + from.width / 2 - to.left - to.width / 2, dy = from.top + from.height / 2 - to.top - to.height / 2;
        c.animate([{ transform: `translate(${dx}px, ${dy}px) rotate(${k * 4 - 4}deg) scale(.7)`, opacity: 0 }, { opacity: 1, offset: .35 }, { transform: 'none', opacity: 1 }],
          { duration: 420, delay: k * 70, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' });
      });
    }
    const low = tray.getBoundingClientRect().bottom - window.innerHeight + 24;
    if (low > 0) window.scrollBy({ top: Math.min(low, deck.getBoundingClientRect().top - 90), behavior: animate && !calm ? 'smooth' : 'auto' });
  };
  wrap.querySelectorAll('[data-deck]').forEach(d => d.addEventListener('click', () => d === current ? close() : open(d, true)));
  const onResize = () => { if (!document.body.contains(wrap)) return window.removeEventListener('resize', onResize); if (current) place(); };
  window.addEventListener('resize', onResize);
  const start = openId && wrap.querySelector(`[data-deck="${CSS.escape(openId)}"]`);
  if (start) open(start, false);
}

function renderHome(openDeck) {
  document.title = 'BioStudy';
  const step = nextStep(), deck = dailyDeck(), n = deck.review.length + deck.fresh.length;
  const weak = weakBranches(), act = Activity.all(), streak = Activity.streak();

  const parts = [];
  if (deck.review.length) parts.push(`${deck.review.length} to review`);
  if (deck.fresh.length) parts.push(`${deck.fresh.length} new`);
  const cardsPanel = n
    ? `<p class="big-num">${n}</p><p class="panel-note">${parts.join(', ')}. From every lesson you have opened.</p><a class="btn primary" href="#/today">Start today's cards</a>`
    : deck.started
      ? `<p class="panel-lead">All caught up</p><p class="panel-note">${deck.next < Infinity ? `Your next card is due ${whenText(deck.next)}.` : ''}${deck.waiting ? ` ${plural(deck.waiting, 'new card')} waiting for tomorrow.` : ''}</p>`
      : `<p class="panel-lead">No cards yet</p><p class="panel-note">Open any lesson and its flashcards will start showing up here, ${NEW_PER_DAY} new ones a day.</p>`;

  const week = Array.from({ length: 7 }, (_, k) => {
    const d = daysAgo(6 - k), on = act.days[dayKey(d)];
    const name = d.toLocaleDateString('en', { weekday: 'long' });
    return `<li class="${on ? 'on' : ''} ${k === 6 ? 'today' : ''}" title="${name}: ${on ? 'studied' : 'no study'}"><i></i>${name[0]}</li>`;
  }).join('');
  const quizzed = TOPICS.reduce((s, t) => s + topicStats(t).done, 0), total = TOPICS.reduce((s, t) => s + t.branches.length, 0);

  const card = t => {
    const base = TOPICS.find(x => x.id === BUILDS_ON[t.id]);
    const s = topicStats(t), q = t.branches.reduce((k, b) => k + (b.quiz || []).length, 0);
    return `<a class="topic-card" href="#/topic/${t.id}" style="--accent:${t.color || '#0f766e'}">
      <div class="topic-art">${ART(t.id)}</div>
      <div class="topic-body">
        <h3>${t.title}</h3>
        <p>${t.subtitle || ''}</p>
        ${base ? `<p class="builds">Builds on ${base.title}</p>` : ''}
        ${branchPips(t)}
        <div class="topic-meta"><span>${plural(t.branches.length, 'branch')}, ${plural(q, 'question')}</span>
        <span>${s.done ? `${s.done} of ${t.branches.length} quizzed, average ${s.avg}%` : ''}</span></div>
      </div>
    </a>`;
  };
  const el = setView(`
    <h1 class="sr-only">BioStudy</h1>
    <section class="today">
      <a class="continue" href="${step.href}" style="--accent:${step.t.color || '#0f766e'}">
        <div class="continue-art">${ART(step.t.id)}</div>
        <div class="continue-body">
          <p class="continue-label">${step.label}</p>
          <h2>${step.b.title}</h2>
          <p class="continue-where">${step.i === null ? '' : `${step.t.title}, branch ${step.i + 1} of ${step.t.branches.length}`}${step.note ? `<span>${step.note}</span>` : ''}</p>
          <span class="btn onaccent">${step.action}</span>
        </div>
      </a>
      <div class="panel">
        <h2>Today's cards</h2>
        ${cardsPanel}
      </div>
      <div class="panel">
        <h2>This week</h2>
        <ol class="week">${week}</ol>
        <p class="panel-note">${streak ? `${streak}-day streak. ` : 'Finish a quiz or review a card to mark a day. '}${quizzed} of ${total} quizzes taken.</p>
      </div>
    </section>
    ${weak.length ? `<section class="weak">
      <h2 class="section-title">Worth another pass</h2>
      <div class="weak-list">${weak.map(({ t, b, p }) => `
        <a href="#/topic/${bKey(t, b)}" style="--accent:${t.color || '#0f766e'}"><b class="weak-score">${p.best}%</b><span><strong>${b.title}</strong><small>${t.title}</small></span></a>`).join('')}</div>
    </section>` : ''}
    <div class="section-row"><h2 class="section-title">Pick a deck</h2><a href="#/map">See how the topics connect</a></div>
    <section class="decks">${groupedTopics().map(deckHTML).join('')}</section>
    ${backupHTML()}`);
  el.querySelector('.continue').addEventListener('click', () => { RESUME = step.resume || null; });
  wireBackup(el);
  wireDecks(el, card, openDeck);
}

/* ---------- daily session ---------- */
function renderToday() {
  document.title = "Today's cards · BioStudy";
  const deck = dailyDeck(), cards = shuffle(deck.review).concat(deck.fresh);
  if (!cards.length) { location.hash = '#/'; return; }
  const el = setView(`<section class="narrow">
    <nav class="crumbs"><a href="#/">Home</a> › <span>Today's cards</span></nav>
    <header class="branch-head"><h1>Today's cards</h1>
      <p class="lead">Say the answer to yourself, then flip. “Again” brings a card back soon, “Good” pushes it further out.</p></header>
    <div id="rv"></div></section>`);
  runCards(el.querySelector('#rv'), cards, () => { location.hash = '#/'; }, 'Back to home');
}
