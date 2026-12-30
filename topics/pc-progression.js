/* Prostate cancer · Branch: Disease Progression & CRPC/NEPC (content). Quiz and cards are in pc-progression-quiz.js */
(function () {
  const t = TOPICS.find(x => x.id === 'prostate-cancer');
  t.branches.push({
    id: 'progression',
    title: 'Disease Progression & CRPC / NEPC',
    summary: 'The path from a precursor lesion to resistant and AR-indifferent cancer, and the five ways the tumour escapes hormone therapy.',
    content: `
<div class="bigidea"><b>The whole branch in one line:</b> prostate cancer first <b>obeys</b> the hormone, then learns to <b>ignore the drug</b> while keeping AR on, and in some patients finally <b>ignores the hormone altogether</b>.</div>

<h2>Picture 1 · The road</h2>
<figure class="diagram" data-diagram="progression"><figcaption>Eight stages, read left to right along the top row and then back along the bottom. The colour bar shows how dependent the tumour is on androgen.</figcaption></figure>
<div class="hooks">
  <div class="hook"><div class="h-top">🔪</div><div class="h-name">Early: curable</div><div class="h-say">Still inside the gland. Surgery or radiation can remove or kill it.</div></div>
  <div class="hook"><div class="h-top">📈</div><div class="h-name">Rising PSA</div><div class="h-say">The first sign it came back, often before anything shows on a scan.</div></div>
  <div class="hook"><div class="h-top">🔒</div><div class="h-name">Late: manageable</div><div class="h-say">Spread to bone and nodes. Hormone therapy slows it, but it does not cure.</div></div>
</div>
<div class="mnemonic"><div class="m-icon">🧠</div><div class="m-body"><b>Obeys. Resists. Ignores.</b><span class="m-sub">Hormone-sensitive (obeys the hormone), castration-resistant (resists the drug but still uses AR), AR-indifferent / neuroendocrine (ignores AR altogether).</span></div></div>
<details class="reveal"><summary>Test yourself: what does "castration-resistant" actually mean?</summary>
<p>The cancer keeps progressing even though testosterone is already at <b>castrate level</b> (below about 50 ng/dL) because of androgen deprivation therapy. It does <b>not</b> mean the tumour has stopped using AR. Usually it has not.</p></details>

<h3>Where it spreads</h3>
<ul>
  <li><strong>Bone</strong> is by far the most common site, usually the spine and pelvis. The bone lesions are mostly <em>dense</em> (osteoblastic), not eaten away.</li>
  <li><strong>Lymph nodes</strong> come next. <strong>Liver and lung</strong> are less common and usually mean a worse outlook.</li>
  <li><strong>Why the spine?</strong> Veins around the prostate connect to veins around the vertebrae (the Batson plexus), giving cancer cells a direct route. That is one idea; the "seed and soil" idea says bone simply suits the cells.</li>
</ul>
<div class="mnemonic"><div class="m-icon">🦴</div><div class="m-body"><b>Prostate cancer is a bone seeker.</b><span class="m-sub">Spine, pelvis, ribs. That is why VCaP (vertebra) and PC-3 (bone) exist as cell lines, and why bone scans are part of staging.</span></div></div>

<h2>Picture 2 · PSA tells the story (until it doesn't)</h2>
<figure class="diagram" data-diagram="psaCurve"><figcaption>Orange = PSA. Dashed purple = tumour burden. Follow them through surgery, recurrence, hormone therapy, resistance and finally transformation.</figcaption></figure>
<ul>
  <li><strong>Surgery:</strong> PSA falls to almost zero because the gland is gone.</li>
  <li><strong>Biochemical recurrence (BCR):</strong> PSA starts to rise again, so cancer cells are still making it.</li>
  <li><strong>ADT:</strong> PSA falls again as AR signalling is cut. This is the "obeys" phase.</li>
  <li><strong>CRPC:</strong> PSA rises again <em>despite</em> castrate testosterone. AR is back on.</li>
  <li><strong>NEPC:</strong> the tumour grows while PSA stays low, because AR is no longer driving it.</li>
</ul>
<div class="mnemonic"><div class="m-icon">📣</div><div class="m-body"><b>PSA is AR's echo. No AR, no echo.</b><span class="m-sub">PSA is made when AR switches its gene on. So a rising PSA means AR is active, and a tumour that grows with a low PSA has probably stopped using AR.</span></div></div>
<details class="reveal"><summary>Test yourself: a patient's scans show the tumour growing but PSA is low. What worries you?</summary>
<p>That the tumour may have become <b>AR-indifferent or neuroendocrine</b>. PSA depends on AR activity, so it no longer reflects the tumour size.</p></details>

<h2>Picture 3 · The escape routes (the Five M's)</h2>
<figure class="diagram" data-diagram="crpcEscape"><figcaption>Animated: testosterone dots hit the ADT wall and vanish, but the tumour keeps AR on through five routes (orange dots).</figcaption></figure>
<div class="mnemonic"><div class="m-icon">5️⃣</div><div class="m-body"><b>The five M's: More, Mutant, Mini, Make, Miss.</b><span class="m-sub">More AR, a Mutant AR, a Mini AR (AR-V7), Make its own androgen, or Miss AR altogether through a bypass pathway.</span></div></div>
<table>
  <thead><tr><th>Route</th><th>What happens</th><th>Which drug it defeats</th></tr></thead>
  <tbody>
    <tr><td><b>More AR</b></td><td>The <em>AR</em> gene is amplified, so the cell is so sensitive that the tiny amount of androgen left is enough.</td><td>Low-dose androgen deprivation</td></tr>
    <tr><td><b>Mutant AR</b></td><td>Mutations in the ligand-binding domain let other steroids, or even an anti-androgen, activate AR.</td><td>Some anti-androgens</td></tr>
    <tr><td><b>Mini AR</b></td><td>Splice variants such as <b>AR-V7</b> lack the ligand-binding domain, so AR is on all the time.</td><td>Enzalutamide and other drugs that bind that domain</td></tr>
    <tr><td><b>Make androgen</b></td><td>The tumour makes its own androgens from precursors using enzymes such as CYP17A1.</td><td>ADT alone (abiraterone targets this route)</td></tr>
    <tr><td><b>Miss AR</b></td><td>Other receptors, for example the glucocorticoid receptor (GR), take over the AR gene programme.</td><td>AR-blocking drugs</td></tr>
  </tbody>
</table>
<p>Each escape pushed researchers towards a new drug. That history is in <a href="#/topic/prostate-cancer/drugs">The Drug Story</a>.</p>
<details class="reveal"><summary>Test yourself: why is enzalutamide weaker against AR-V7?</summary>
<p>Enzalutamide works by binding the <b>ligand-binding domain</b> of AR. AR-V7 does not have that domain, so the drug has nothing to bind and AR stays on. (This is why 22Rv1 is a useful AR-V7 model.)</p></details>

<h2>Picture 4 · The last step: leaving AR behind</h2>
<p>If drugs block AR strongly enough, a subset of tumours stop depending on it at all. This is <strong>lineage plasticity</strong>: the cancer cell changes <em>identity</em>, from a luminal gland cell towards something stem-like or neuroendocrine.</p>
<table>
  <thead><tr><th></th><th>AR-driven CRPC</th><th>NEPC / AR-indifferent</th></tr></thead>
  <tbody>
    <tr><td><b>AR signalling</b></td><td>On (by one of the five M's)</td><td>Low or off</td></tr>
    <tr><td><b>PSA</b></td><td>Rising</td><td>Low, even with a big tumour</td></tr>
    <tr><td><b>Typical changes</b></td><td>AR amplification, mutation, AR-V7</td><td><em>RB1</em> and <em>TP53</em> loss, MYCN and AURKA gain</td></tr>
    <tr><td><b>Markers</b></td><td>AR, PSA, NKX3-1</td><td>Synaptophysin, chromogranin A, CD56</td></tr>
    <tr><td><b>Drivers</b></td><td>AR pathway</td><td>Epigenetic and identity factors such as EZH2, SOX2</td></tr>
    <tr><td><b>Response to AR drugs</b></td><td>Often some, then resistance</td><td>Little or none</td></tr>
  </tbody>
</table>
<div class="mnemonic"><div class="m-icon">🦎</div><div class="m-body"><b>Plasticity = changing costume to dodge the drug.</b><span class="m-sub">The tumour that cannot beat the AR drug takes the AR out of the picture. The cell line to remember is NCI-H660.</span></div></div>
<details class="reveal"><summary>Test yourself: which two tumour suppressors are typically lost in neuroendocrine transformation?</summary>
<p><b>RB1 and TP53.</b> Losing them removes the brakes that keep a cell committed to its luminal identity.</p></details>

<h2>Picture 5 · Why immune drugs struggle here</h2>
<p>Most prostate tumours are immunologically <strong>cold</strong>: few T cells inside, and myeloid cells (macrophages and similar) that suppress them. That is why checkpoint inhibitors, which only cut the brake cable on T cells that are already there, help only a small group of patients. It also explains why researchers study the myeloid side of the tumour.</p>
<div class="mnemonic"><div class="m-icon">🧊</div><div class="m-body"><b>Cold tumour: nothing for the brake-cutter to free.</b><span class="m-sub">Connects straight back to the Immunology topic: no T cells inside means anti-PD-1 has nothing to work on.</span></div></div>

<div class="callout key"><b>Key points</b>
<ul>
  <li><strong>Road:</strong> precursor → localized → recurrence → metastatic hormone-sensitive → CRPC → NEPC.</li>
  <li><strong>Castration-resistant</strong> means progressing at castrate testosterone, usually still AR-driven.</li>
  <li><strong>PSA</strong> is AR's echo: low PSA with a growing tumour suggests AR is no longer in charge.</li>
  <li><strong>Five M's:</strong> More, Mutant, Mini (AR-V7), Make, Miss.</li>
  <li><strong>NEPC:</strong> plasticity, RB1/TP53 loss, AR-low, low PSA, little response to AR drugs.</li>
</ul></div>
`,
    quiz: [],
    cards: []
  });
})();
