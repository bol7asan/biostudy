'use strict';
/* =========================================================
   Search, hover definitions and the concept map.
   All three read the lessons and js/glossary.js, so new topics join in on their own.
   ========================================================= */

/* ---------- index: every lesson, split at its headings ---------- */
let LESSON_INDEX = null;
function lessonIndex() {
  if (LESSON_INDEX) return LESSON_INDEX;
  return LESSON_INDEX = TOPICS.flatMap(t => t.branches.map(b => {
    const html = b.content.replace(/<div class="(?:h-top|m-icon)">[^<]*<\/div>/g, '').replace(/<\/(?:p|li|td|th|tr|div|h\d|summary|figcaption|span|pre)>/g, '$& ');
    const body = new DOMParser().parseFromString(html, 'text/html').body;
    const sections = [{ n: -1, title: '', text: '' }];
    const walk = node => {
      for (const c of node.childNodes) {
        if (c.nodeType === 3) sections[sections.length - 1].text += c.data;
        else if (/^H[23]$/.test(c.nodeName)) sections.push({ n: sections.length - 1, title: c.textContent.trim(), text: '' });
        else walk(c);
      }
    };
    walk(body);
    sections.forEach(s => { s.text = s.text.replace(/\s+/g, ' ').trim(); });
    sections[0].text = `${stripTags(b.summary)} ${sections[0].text}`;
    return { t, b, key: bKey(t, b), sections };
  }));
}
const colourOf = t => t.color || '#0f766e';
const countIn = (s, re) => (s.match(re) || []).length;
const glossRe = g => new RegExp(`(?<![\\w-])(?:${g.src})(?![\\w-])`, 'g');
const gFits = (g, t) => !g.only || g.only.includes(t.id);

/* where a term appears: [{t, b, key, n, sections:[{n, title, count}]}], most mentions first */
function mentions(g) {
  if (g.found) return g.found;
  const re = glossRe(g);
  return g.found = lessonIndex().filter(l => gFits(g, l.t)).map(l => {
    const sections = l.sections.map(s => ({ ...s, count: countIn(`${s.title} ${s.text}`, re) })).filter(s => s.count);
    return { ...l, sections, n: sections.reduce((k, s) => k + s.count, 0) };
  }).filter(l => l.n).sort((a, b) => b.n - a.n);
}

/* ---------- jump to a passage inside a lesson ---------- */
let JUMP = null;                                  // {key, n: heading number, re}
function jumpTo(key, n, re) {
  JUMP = { key, n, re };
  const hash = `#/topic/${key}`;
  if (location.hash === hash) route(); else location.hash = hash;
}
function landJump(key, article) {
  const j = JUMP; JUMP = null;
  if (!j || j.key !== key) return;
  const heads = article.querySelectorAll('h2, h3'), from = heads[j.n], to = heads[j.n + 1];
  const after = (a, b) => !!(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);
  const walker = document.createTreeWalker(article, NodeFilter.SHOW_TEXT, n => n.parentNode.closest('svg, .lab') ? 2 : 1);
  let target = from || article, node;
  while (j.re && (node = walker.nextNode())) {
    if (from && !from.contains(node) && !after(from, node)) continue;
    if (to && (to.contains(node) || after(to, node))) break;
    j.re.lastIndex = 0;
    const m = j.re.exec(node.data);
    if (!m) continue;
    const box = node.parentNode.closest('details'); if (box) box.open = true;
    const r = document.createRange(), mark = document.createElement('mark');
    r.setStart(node, m.index); r.setEnd(node, m.index + m[0].length);
    r.surroundContents(mark);
    target = mark; break;
  }
  const y = target.getBoundingClientRect().top + window.scrollY - (target.nodeName === 'MARK' ? window.innerHeight * .35 : 84);
  window.scrollTo(0, Math.max(0, y));
}

/* ---------- hover definitions ---------- */
function markTerms(article, t, key) {
  const list = GLOSSARY.filter(g => gFits(g, t));
  const parts = list.map((g, i) => `(?<g${i}>${g.src})`);
  /* longest names first, so AR-V7 is not read as AR */
  const order = list.map((g, i) => i).sort((a, b) => Math.max(...list[b].names.map(n => n.length)) - Math.max(...list[a].names.map(n => n.length)));
  const re = new RegExp(`(?<![\\w-])(?:${order.map(i => parts[i]).join('|')})(?![\\w-])`, 'g');
  const walker = document.createTreeWalker(article, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, n =>
    n.nodeType === 1 && n.matches('svg, a, code, pre, summary, th, button, .lab, .h-top, .h-name, .callout-title') ? 2 : 1);
  let seen = new Set(), n;
  const work = [];
  while ((n = walker.nextNode())) {
    if (n.nodeType === 1) { if (n.nodeName === 'H2') seen = new Set(); continue; }     // once per section is enough
    if (n.parentNode.closest('h1, h2, h3, h4')) continue;
    const hits = [];
    for (const m of n.data.matchAll(re)) {
      const i = Object.keys(m.groups).find(k => m.groups[k] !== undefined).slice(1);
      if (seen.has(i)) continue;
      seen.add(i); hits.push([m.index, m[0], list[i]]);
    }
    if (hits.length) work.push([n, hits]);
  }
  work.forEach(([node, hits]) => {
    const f = document.createDocumentFragment();
    let at = 0;
    hits.forEach(([i, word, g]) => {
      f.append(node.data.slice(at, i));
      const s = document.createElement('span');
      s.className = 'gl'; s.tabIndex = 0; s.setAttribute('role', 'button'); s.textContent = word;
      s.dataset.term = GLOSSARY.indexOf(g); s.dataset.at = key;
      f.append(s); at = i + word.length;
    });
    f.append(node.data.slice(at));
    node.replaceWith(f);
  });
}

const Tip = {
  el: null, on: null, timer: null,
  show(span) {
    clearTimeout(this.timer);
    if (this.on === span) return;
    this.hide();
    const g = GLOSSARY[span.dataset.term], best = mentions(g).find(m => m.key !== span.dataset.at);
    const el = this.el = document.createElement('div');
    el.className = 'gl-tip'; el.id = 'glTip'; el.setAttribute('role', 'tooltip');
    el.innerHTML = `<b>${g.term}</b><p>${g.def}</p>${best ? `<button type="button">Also in ${best.t.title}: ${best.b.title}</button>` : ''}`;
    document.body.append(el);
    span.setAttribute('aria-describedby', 'glTip');
    this.on = span;
    el.onmouseenter = () => clearTimeout(this.timer);
    el.onmouseleave = () => this.later();
    const btn = el.querySelector('button');
    if (btn) btn.onclick = () => { this.hide(); jumpTo(best.key, best.sections[0].n, glossRe(g)); };
    this.place();
  },
  place() {
    const { el, on } = this, r = on.getClientRects()[0];
    if (!r || r.bottom < 60 || r.top > window.innerHeight) return this.hide();
    const w = el.offsetWidth, h = el.offsetHeight;
    const above = r.bottom + h + 14 > window.innerHeight && r.top - h > 70;
    el.style.left = `${Math.max(10, Math.min(r.left, document.documentElement.clientWidth - w - 10))}px`;
    el.style.top = `${above ? r.top - h - 6 : r.bottom + 6}px`;
  },
  later() { clearTimeout(this.timer); this.timer = setTimeout(() => this.hide(), 180); },
  hide() {
    clearTimeout(this.timer);
    if (this.el) this.el.remove();
    if (this.on) this.on.removeAttribute('aria-describedby');
    this.el = this.on = null;
  }
};
document.addEventListener('pointerover', e => { if (e.pointerType === 'mouse' && e.target.matches && e.target.matches('.gl')) Tip.show(e.target); });
document.addEventListener('pointerout', e => { if (e.pointerType === 'mouse' && e.target.matches && e.target.matches('.gl')) Tip.later(); });
document.addEventListener('focusin', e => { if (e.target.matches('.gl')) Tip.show(e.target); });
document.addEventListener('click', e => {
  if (e.target.matches('.gl')) Tip.show(e.target);
  else if (Tip.el && !Tip.el.contains(e.target)) Tip.hide();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') Tip.hide();
  else if (e.key === 'Enter' && e.target.matches('.gl') && Tip.el && Tip.el.querySelector('button')) Tip.el.querySelector('button').click();
});
window.addEventListener('scroll', () => { if (Tip.el) Tip.place(); }, { passive: true });
window.addEventListener('hashchange', () => Tip.hide());

/* ---------- search ---------- */
/* tolerant word pattern: PD1 finds PD-1, tumor finds tumour, fiber finds fibre */
function wordPattern(w) {
  return w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    .replace(/[-–]/g, '[-– ]?')
    .replace(/([a-z])(?=\d)/gi, '$1[-– ]?')
    .replace(/ou?r/gi, 'ou?r').replace(/fib(?:re|er)/gi, 'fib(?:re|er)').replace(/i[sz](?=e|ati|ing)/gi, 'i[sz]');
}
function searchLessons(query) {
  const words = query.trim().split(/\s+/).filter(Boolean);
  if (!words.length) return null;
  const run = whole => {
    const pats = words.map((w, i) => {
      const short = w.length <= 3, last = i === words.length - 1;
      return `(?<![\\p{L}\\p{N}])${wordPattern(w)}${whole && (short || !last) ? 's?(?![\\p{L}\\p{N}])' : ''}`;
    });
    const each = pats.map(p => new RegExp(p, 'giu'));
    const phrase = new RegExp(pats.map(p => `(?:${p})`).join('[\\s-]+'), 'giu');
    const lessons = lessonIndex().map(l => {
      const name = `${l.t.title} ${l.b.title}`;
      const sections = l.sections.map(s => {
        const all = `${s.title} ${s.text}`;
        if (!each.every(r => all.search(r) >= 0)) return null;
        const n = Math.min(...each.map(r => countIn(all, r))), exact = words.length > 1 && all.search(phrase) >= 0;
        return { ...s, count: n, exact, score: n + (each.every(r => s.title.search(r) >= 0) ? 6 : 0) + (exact ? 8 : 0) };
      }).filter(Boolean).sort((a, b) => b.score - a.score);
      const inName = each.every(r => name.search(r) >= 0);
      return { ...l, sections, n: sections.reduce((k, s) => k + s.count, 0), score: sections.reduce((k, s) => k + s.score, 0) + (inName ? 20 : 0) };
    }).filter(l => l.score).sort((a, b) => b.score - a.score);
    return { lessons, each, phrase };
  };
  let out = run(true);
  if (!out.lessons.length) out = run(false);
  const flat = s => s.toLowerCase().replace(/[-–\s]/g, ''), q = flat(query);
  out.gloss = GLOSSARY.find(g => g.names.some(n => flat(n) === q)) || (q.length > 3 && GLOSSARY.find(g => g.names.some(n => flat(n).startsWith(q)))) || null;
  return out;
}
function snippet(text, res, s) {
  const re = s.exact ? res.phrase : res.each[0];
  const at = Math.max(0, text.search(re)), a = Math.max(0, at - 50);
  let cut = text.slice(a, at + 110).replace(/\s\S*$/, '');
  if (a) cut = cut.replace(/^\S*\s/, '');
  const any = new RegExp(res.each.map(r => r.source).join('|'), 'giu');
  let html = '', p = 0;
  for (const m of cut.matchAll(any)) { html += esc(cut.slice(p, m.index)) + `<mark>${esc(m[0])}</mark>`; p = m.index + m[0].length; }
  return `${a ? '… ' : ''}${html}${esc(cut.slice(p))} …`;
}

function openSearch(start = '') {
  if (document.querySelector('dialog.search')) return;
  Tip.hide();
  const d = document.createElement('dialog');
  d.className = 'search'; d.setAttribute('aria-label', 'Search lessons');
  d.innerHTML = `<div class="search-bar"><input type="search" placeholder="Search every lesson" aria-label="Search every lesson" autocomplete="off" spellcheck="false"><button class="btn small" type="button">Close</button></div><div class="search-out" aria-live="polite"></div>`;
  document.body.append(d);
  const inp = d.querySelector('input'), out = d.querySelector('.search-out');
  let hits = [];
  const draw = () => {
    const res = searchLessons(inp.value);
    hits = []; out.scrollTop = 0;
    if (!res) {
      const top = conceptList().slice(0, 8);
      out.innerHTML = `<p class="panel-note">Ideas that turn up in the most topics:</p><div class="chips">${top.map(c => `<button class="chip" type="button">${c.g.term}</button>`).join('')}</div>`;
      out.querySelectorAll('.chip').forEach(c => c.addEventListener('click', () => { inp.value = c.textContent; inp.focus(); draw(); }));
      return;
    }
    const g = res.gloss;
    out.innerHTML = (g ? `<div class="search-def"><b>${g.term}</b> ${g.def}</div>` : '') + (res.lessons.length
      ? res.lessons.map(l => `<section style="--accent:${colourOf(l.t)}"><h3>${l.b.title}</h3><p class="search-where">${l.t.title}${l.n ? `, ${plural(l.n, 'mention')}` : ''}</p>${
          (l.sections.length ? l.sections.slice(0, 3) : [{ n: -1, title: '', text: stripTags(l.b.summary), count: 0 }]).map(s => {
            hits.push([l.key, s.n, s.count ? new RegExp((s.exact ? res.phrase : res.each[0]).source, 'giu') : null]);
            return `<a href="#/topic/${l.key}" data-hit="${hits.length - 1}"><strong>${esc(s.title || 'Start of the lesson')}</strong><span>${snippet(s.text || s.title, res, s)}</span></a>`;
          }).join('')}</section>`).join('')
      : `<p class="search-none">Nothing found for “${esc(inp.value.trim())}”. Try a shorter word or a gene name.</p>`);
  };
  const go = i => { const h = hits[i]; if (!h) return; d.close(); jumpTo(...h); };
  inp.addEventListener('input', draw);
  out.addEventListener('click', e => {
    const a = e.target.closest('[data-hit]');
    if (a && !e.metaKey && !e.ctrlKey) { e.preventDefault(); go(+a.dataset.hit); }
  });
  d.addEventListener('keydown', e => {
    e.stopPropagation();                          // keep quiz and flashcard shortcuts out of the search box
    if (e.key === 'Enter' && e.target === inp) { e.preventDefault(); go(0); }
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    const links = [inp, ...out.querySelectorAll('[data-hit]')], k = links.indexOf(document.activeElement) + (e.key === 'ArrowDown' ? 1 : -1);
    if (links[k]) { e.preventDefault(); links[k].focus(); }
  });
  d.addEventListener('click', e => { if (e.target === d) d.close(); });
  d.querySelector('button').addEventListener('click', () => d.close());
  d.addEventListener('close', () => d.remove());
  d.showModal();
  inp.value = start; draw(); inp.focus();
}
document.addEventListener('keydown', e => {
  const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.nodeName);
  if ((e.key === '/' && !typing && !e.metaKey && !e.ctrlKey) || (e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey))) { e.preventDefault(); openSearch(); }
});

/* ---------- concept map ---------- */
/* ideas mentioned in two or more topics, widest reach first */
let CONCEPTS = null;
function conceptList() {
  if (CONCEPTS) return CONCEPTS;
  return CONCEPTS = GLOSSARY.filter(g => g.map).map(g => {
    const found = mentions(g), topics = [...new Set(found.map(m => m.t))];
    return { g, found, topics, n: found.reduce((k, m) => k + m.n, 0) };
  }).filter(c => c.topics.length > 1).sort((a, b) => b.topics.length - a.topics.length || b.n - a.n);
}

function renderMap(startTerm) {
  document.title = 'Concept map · BioStudy';
  const topics = groupedTopics().flatMap(g => g.topics);
  const narrow = window.innerWidth < 700;
  const concepts = conceptList().slice(0, narrow ? 16 : 26);
  const el = setView(`
    <nav class="crumbs"><a href="#/">Home</a> › <span>Concept map</span></nav>
    <header class="branch-head"><h1>Concept map</h1>
      <p class="lead">Lines join each idea to the topics that use it. Pick an idea or a topic to follow it.</p></header>
    <div class="map-layout"><div class="map"><svg aria-hidden="true"></svg>
      ${topics.map((t, i) => `<button type="button" class="map-topic" data-t="${i}" style="--accent:${colourOf(t)}">${t.title}</button>`).join('')}
      ${concepts.map((c, i) => `<button type="button" class="map-idea" data-c="${i}">${c.g.term}</button>`).join('')}
    </div><div class="map-info panel" aria-live="polite"></div></div>`);
  const map = el.querySelector('.map'), svg = map.querySelector('svg'), info = el.querySelector('.map-info');
  const tEls = [...map.querySelectorAll('.map-topic')], cEls = [...map.querySelectorAll('.map-idea')];

  const layout = () => {
    const W = map.clientWidth, H = map.clientHeight;
    const half = Math.ceil(topics.length / 2);
    const tp = tEls.map((e, i) => {                // topics sit on a ring, or down both sides of a phone
      if (narrow) {
        const right = i < half, n = right ? half : topics.length - half, k = right ? i : topics.length - 1 - i, w = e.offsetWidth, h = e.offsetHeight;
        return { x: right ? W - w / 2 - 6 : w / 2 + 6, y: n < 2 ? H / 2 : h / 2 + 8 + k / (n - 1) * (H - h - 16), w, h, fixed: true };
      }
      const a = -Math.PI / 2 + (i + .5) / topics.length * Math.PI * 2, w = e.offsetWidth, h = e.offsetHeight;
      return { x: W / 2 + Math.cos(a) * (W - w - 8) / 2, y: H / 2 + Math.sin(a) * (H - h - 8) / 2, w, h, fixed: true };
    });
    const cp = cEls.map((e, i) => {                // ideas start between their topics, then push apart
      const own = concepts[i].topics.map(t => tp[topics.indexOf(t)]), mid = k => own.reduce((s, p) => s + p[k], 0) / own.length;
      const k = own.length > 2 ? 1.2 : .9, x = W / 2 + (mid('x') - W / 2) * k + Math.cos(i * 2.4) * W * .07, y = H / 2 + (mid('y') - H / 2) * k + Math.sin(i * 2.4) * H * .07;
      return { x, y, hx: x, hy: y, w: e.offsetWidth, h: e.offsetHeight };
    });
    if (narrow) cp.slice().sort((a, b) => a.y - b.y).forEach((p, i) => { p.x = W / 2; p.y = 34 + i / Math.max(1, cp.length - 1) * (H - 68); });
    const all = [...tp, ...cp], gap = 10;
    for (let k = 0; !narrow && k < 500; k++) {
      if (k < 380) cp.forEach(p => { p.x += (p.hx - p.x) * .02; p.y += (p.hy - p.y) * .02; });
      for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) {
        const a = all[i], b = all[j];
        if (a.fixed && b.fixed) continue;
        const ox = (a.w + b.w) / 2 + gap - Math.abs(a.x - b.x), oy = (a.h + b.h) / 2 + gap - Math.abs(a.y - b.y);
        if (ox <= 0 || oy <= 0) continue;
        const ax = ox * .4 < oy ? 'x' : 'y', d = (ax === 'x' ? ox : oy) * (a[ax] < b[ax] ? -1 : 1);
        if (a.fixed) b[ax] -= d; else if (b.fixed) a[ax] += d; else { a[ax] += d / 2; b[ax] -= d / 2; }
      }
      cp.forEach(p => { p.x = Math.max(p.w / 2 + 2, Math.min(W - p.w / 2 - 2, p.x)); p.y = Math.max(p.h / 2 + 2, Math.min(H - p.h / 2 - 2, p.y)); });
    }
    tEls.forEach((e, i) => { e.style.left = `${tp[i].x}px`; e.style.top = `${tp[i].y}px`; });
    cEls.forEach((e, i) => { e.style.left = `${cp[i].x}px`; e.style.top = `${cp[i].y}px`; });
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.innerHTML = concepts.map((c, i) => c.topics.map(t => {
      const k = topics.indexOf(t);
      return `<line data-c="${i}" data-t="${k}" x1="${cp[i].x.toFixed(1)}" y1="${cp[i].y.toFixed(1)}" x2="${tp[k].x.toFixed(1)}" y2="${tp[k].y.toFixed(1)}" style="stroke:${colourOf(t)}"/>`;
    }).join('')).join('');
  };
  const light = (cs, ts, picked) => {
    map.classList.add('picked');
    cEls.forEach((e, i) => { e.classList.toggle('on', cs.includes(i)); e.setAttribute('aria-pressed', picked === e); });
    tEls.forEach((e, i) => { e.classList.toggle('on', ts.includes(i)); e.setAttribute('aria-pressed', picked === e); });
    svg.querySelectorAll('line').forEach(l => l.classList.toggle('on', cs.includes(+l.dataset.c) && ts.includes(+l.dataset.t)));
  };
  const pickIdea = i => {
    const c = concepts[i];
    light([i], c.topics.map(t => topics.indexOf(t)), cEls[i]);
    history.replaceState(null, '', `#/map/${encodeURIComponent(c.g.term)}`);
    info.innerHTML = `<h2>${/^[a-z][a-z]/.test(c.g.term) ? c.g.term[0].toUpperCase() + c.g.term.slice(1) : c.g.term}</h2><p>${c.g.def}</p><p class="map-sub">Where it comes up</p><div class="map-links">${c.found.map((m, k) =>
      `<a href="#/topic/${m.key}" data-k="${k}" style="--accent:${colourOf(m.t)}"><strong>${m.b.title}</strong><small>${m.t.title}, ${plural(m.n, 'mention')}</small></a>`).join('')}</div>`;
    info.querySelectorAll('[data-k]').forEach(a => a.addEventListener('click', e => {
      if (e.metaKey || e.ctrlKey) return;
      e.preventDefault();
      const m = c.found[a.dataset.k]; jumpTo(m.key, m.sections[0].n, glossRe(c.g));
    }));
  };
  const pickTopic = i => {
    const t = topics[i], mine = concepts.map((c, k) => k).filter(k => concepts[k].topics.includes(t));
    const near = topics.map(o => ({ o, ideas: o === t ? [] : mine.filter(k => concepts[k].topics.includes(o)) })).filter(x => x.ideas.length).sort((a, b) => b.ideas.length - a.ideas.length);
    light(mine, [i], tEls[i]);
    history.replaceState(null, '', `#/map/${t.id}`);
    info.innerHTML = `<h2>${t.title}</h2><p>${t.subtitle || ''}</p>${near.length
      ? `<p class="map-sub">Shares ideas with</p><div class="map-links">${near.map(x => `<a href="#/topic/${x.o.id}" style="--accent:${colourOf(x.o)}"><strong>${x.o.title}</strong><small>${x.ideas.map(k => concepts[k].g.term).join(', ')}</small></a>`).join('')}</div>`
      : '<p>No ideas shared with another topic yet. Links appear here as lessons are added.</p>'}
      <a class="btn" href="#/topic/${t.id}">Open topic</a>`;
  };
  cEls.forEach((e, i) => e.addEventListener('click', () => pickIdea(i)));
  tEls.forEach((e, i) => e.addEventListener('click', () => pickTopic(i)));
  layout();
  if (document.fonts) document.fonts.ready.then(() => { if (document.body.contains(map)) layout(), relight(); });
  const relight = () => { const p = map.querySelector('[aria-pressed="true"]'); if (p) p.click(); };
  let width = map.clientWidth;
  const onResize = () => {
    if (!document.body.contains(map)) return window.removeEventListener('resize', onResize);
    if (map.clientWidth !== width) { width = map.clientWidth; layout(); relight(); }
  };
  window.addEventListener('resize', onResize);
  const want = startTerm && decodeURIComponent(startTerm), ti = topics.findIndex(t => t.id === want), ci = concepts.findIndex(c => c.g.term === want);
  if (ti >= 0) pickTopic(ti); else if (concepts.length) pickIdea(Math.max(0, ci));
}
