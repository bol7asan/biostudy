'use strict';
/* =========================================================
   Move progress between devices: save it to a file, then load the file elsewhere.
   Loading merges, so nothing already on the device is lost.
   ========================================================= */
const Backup = {
  make() { return { app: 'biostudy', version: 1, saved: new Date().toISOString(), progress: Progress.all(), cards: CardStore.all(), activity: Activity.all() }; },
  /* returns counts of what changed; throws if the file is not a BioStudy copy */
  load(data) {
    if (!data || data.app !== 'biostudy' || data.version !== 1) throw new Error('not a BioStudy file');
    const num = (v, lo, hi) => Math.min(hi, Math.max(lo, Number(v) || 0));
    const rows = (o, ok) => Object.entries(o && typeof o === 'object' ? o : {}).filter(([k, v]) => ok.test(k) && v && typeof v === 'object');
    const now = Date.now(), changed = { quizzes: 0, cards: 0 };

    const p = Progress.all();
    rows(data.progress, /^[\w-]+\/[\w-]+$/).forEach(([k, r]) => {
      const a = { best: num(r.best, 0, 100), last: num(r.last, 0, 100), attempts: num(r.attempts, 1, 1e6), date: num(r.date, 0, now) }, b = p[k];
      const m = b ? { best: Math.max(a.best, b.best), last: a.date > b.date ? a.last : b.last, attempts: Math.max(a.attempts, b.attempts), date: Math.max(a.date, b.date) } : a;
      if (JSON.stringify(m) !== JSON.stringify(b)) changed.quizzes++;
      p[k] = m;
    });

    const c = CardStore.all(), when = x => x.due - BOX_DAYS[x.box] * 86400000;       // the moment it was last graded
    rows(data.cards, /^[\w-]+\/[\w-]+\/q?\d+$/).forEach(([k, r]) => {
      const box = Math.round(num(r.box, 1, 5)), a = { box, due: num(r.due, 0, now + BOX_DAYS[box] * 86400000) };
      if (!c[k] || when(a) > when(c[k])) { c[k] = a; changed.cards++; }
    });

    const act = Activity.all();
    rows(data.activity && data.activity.read, /^[\w-]+\/[\w-]+$/).forEach(([k, r]) => {
      const a = { pos: num(r.pos, 0, 1), max: num(r.max, 0, 1), date: num(r.date, 0, now) }, b = act.read[k];
      act.read[k] = b ? { ...((a.date > b.date) ? a : b), max: Math.max(a.max, b.max) } : a;
    });
    rows(data.activity && data.activity.days, /^\d{4}-\d\d-\d\d$/).forEach(([k, r]) => {
      const b = act.days[k] || {}, m = {};
      ['quiz', 'card', 'fresh'].forEach(x => { const n = Math.max(num(r[x], 0, 1e5), b[x] || 0); if (n) m[x] = n; });
      act.days[k] = m;
    });
    act.last = Object.keys(act.read).sort((x, y) => act.read[y].date - act.read[x].date)[0] || act.last;

    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(p)); localStorage.setItem(CARDS_KEY, JSON.stringify(c)); localStorage.setItem(ACTIVITY_KEY, JSON.stringify(act));
    } catch (e) { throw new Error('storage is off'); }
    return changed;
  }
};

let BACKUP_NOTE = '';
const backupHTML = () => `<section class="backup">
    <div><h2>Use BioStudy on another device</h2><p>Your progress is kept in this browser only. Save it to a file here, send the file to your other device, and load it there. Loading adds to what is already on that device.</p>
    <p class="backup-note" role="status">${BACKUP_NOTE}</p></div>
    <div class="backup-do"><button class="btn" type="button" id="saveCopy">Save progress to a file</button><button class="btn" type="button" id="loadCopy">Load progress from a file</button>
    <input type="file" id="loadFile" accept=".json,application/json" hidden></div></section>`;
function wireBackup(root) {
  const note = root.querySelector('.backup-note'), file = root.querySelector('#loadFile');
  BACKUP_NOTE = '';
  root.querySelector('#saveCopy').addEventListener('click', () => {
    const a = document.createElement('a'), url = URL.createObjectURL(new Blob([JSON.stringify(Backup.make())], { type: 'application/json' }));
    a.href = url; a.download = `biostudy-progress-${dayKey()}.json`;
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
    note.textContent = `Saved as ${a.download}. Look in your downloads.`;
  });
  root.querySelector('#loadCopy').addEventListener('click', () => file.click());
  file.addEventListener('change', async () => {
    const f = file.files[0];
    if (!f) return;
    try {
      const got = Backup.load(JSON.parse(await f.text()));
      BACKUP_NOTE = got.quizzes || got.cards ? `Loaded. Updated ${plural(got.quizzes, 'quiz score')} and ${plural(got.cards, 'flashcard')}.` : 'Loaded. This device was already up to date.';
      const y = window.scrollY; route(); window.scrollTo(0, y);
    } catch (e) {
      note.textContent = e.message === 'storage is off' ? 'This browser is blocking saved data, so nothing was loaded. Check its privacy settings.' : 'That file is not a BioStudy progress file. Pick one named biostudy-progress. Nothing was changed.';
      file.value = '';
    }
  });
}
