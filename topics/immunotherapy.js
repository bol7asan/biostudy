/* Topic: Cancer Immunotherapy. Branch 1 content. Quiz and cards: immunotherapy-quiz.js */
registerTopic({
  id: 'immunotherapy',
  title: 'Cancer Immunotherapy',
  subtitle: 'Fixing the cancer-immunity cycle: brakes, armies, handcuffs, and why some tumours stay cold.',
  icon: '🚦',
  color: '#d6336c',
  intro: `
    <p><b>How to use this topic:</b> it builds on the <b>Immunology</b> topic (especially the five-step cancer-immunity cycle and the three T cell signals). Look at each picture first, then read the few lines under it, then open the <b>Test yourself</b> boxes.</p>
    <p class="muted">Planned branches: 1 The immunotherapy toolbox · 2 Checkpoint inhibitors in depth (biomarkers, resistance, side effects) · 3 Cell therapy (CAR-T, TIL, TCR-T) · 4 Myeloid-targeted and combination strategies · 5 Immunotherapy in prostate cancer. Branches are added on request.</p>`,
  branches: [
    {
      id: 'toolbox',
      title: 'The Immunotherapy Toolbox',
      summary: 'Five pictures: match the tool to the broken step, two brakes, bring your own army, hot vs cold, and where prostate cancer fits.',
      content: `
<div class="bigidea"><b>The whole branch in one line:</b> immunotherapy does not poison the tumour. It <b>repairs or replaces a broken step</b> in the cancer-immunity cycle, so the first question is always <b>"which step is broken?"</b></div>

<h2>Picture 1 · Match the tool to the broken step</h2>
<figure class="diagram" data-diagram="toolbox"><figcaption>The same five-step loop from the Immunology topic. Each step has tools that push on it.</figcaption></figure>
<div class="hooks">
  <div class="hook"><div class="h-top">🚦</div><div class="h-name">Brakes off</div><div class="h-say">Checkpoint antibodies. The T cells exist, something is holding them back.</div></div>
  <div class="hook"><div class="h-top">🪖</div><div class="h-name">New army</div><div class="h-say">TIL, CAR-T, TCR-T. Grow or build T cells outside the body and hand them back.</div></div>
  <div class="hook"><div class="h-top">🔗</div><div class="h-name">Handcuffs</div><div class="h-say">Bispecific engagers. One arm grabs a T cell, the other grabs the tumour.</div></div>
  <div class="hook"><div class="h-top">📚</div><div class="h-name">Lesson plan</div><div class="h-say">Vaccines. Teach T cells what the tumour looks like.</div></div>
</div>
<div class="mnemonic"><div class="m-icon">🧠</div><div class="m-body"><b>Do not ask "which drug?". Ask "which step is broken?"</b><span class="m-sub">Silent T cells inside a tumour need the brakes off. No tumour-reading T cells at all need a lesson plan, a new army or handcuffs.</span></div></div>
<details class="reveal"><summary>Test yourself: a biopsy shows plenty of T cells inside the tumour, but they look exhausted. Which family of tools?</summary>
<p><b>Brakes off</b> (anti-PD-1 or anti-PD-L1). The T cells exist and are in place, so the broken step is step 5, the killing.</p></details>

<h2>Picture 2 · Two brakes</h2>
<figure class="diagram" data-diagram="checkpoints"><figcaption>Watch the cycle: the brake is on, then the antibody lands on it and the T cell is free. Left is the early brake, right is the late one.</figcaption></figure>
<div class="lab" data-lab="pd1"></div>
<p>A <b>checkpoint</b> is a safety brake the immune system uses to avoid attacking your own body. Tumours lean on those brakes. There are two famous ones, and where they act is the key fact:</p>
<ul>
  <li><b>CTLA-4</b> acts <b>early</b>, in the lymph node during priming. It competes with CD28 for CD80/86 on the dendritic cell, so it steals the "go" signal (signal 2 from the Immunology topic).</li>
  <li><b>PD-1</b> acts <b>late</b>, inside the tissue. It sits on T cells, and PD-L1 (on tumour cells and on myeloid cells) presses it.</li>
</ul>
<table>
  <tr><th>Target</th><th>Where it acts</th><th>Example drugs</th></tr>
  <tr><td>CTLA-4</td><td>lymph node (priming)</td><td>ipilimumab, tremelimumab</td></tr>
  <tr><td>PD-1</td><td>tumour (killing)</td><td>pembrolizumab, nivolumab, cemiplimab</td></tr>
  <tr><td>PD-L1</td><td>tumour (killing)</td><td>atezolizumab, durvalumab, avelumab</td></tr>
  <tr><td>LAG-3</td><td>tumour (killing)</td><td>relatlimab (given with nivolumab)</td></tr>
</table>
<div class="hooks">
  <div class="hook"><div class="h-top">🌱</div><div class="h-name">Early brake</div><div class="h-say">CTLA-4. Stops T cells from ever starting.</div></div>
  <div class="hook"><div class="h-top">⚔️</div><div class="h-name">Late brake</div><div class="h-say">PD-1. Stops T cells that are already fighting.</div></div>
  <div class="hook"><div class="h-top">🪞</div><div class="h-name">Tumour copies the stop sign</div><div class="h-say">Attacking T cells release IFN-γ, and IFN-γ turns PD-L1 on. The tumour hides behind the very attack.</div></div>
</div>
<div class="mnemonic"><div class="m-icon">🧠</div><div class="m-body"><b>No engine, no point releasing the brake.</b><span class="m-sub">Checkpoint antibodies only help when tumour-reading T cells are already there. That is why "hot" tumours respond and "cold" ones do not.</span></div></div>
<div class="callout key"><strong>The price of cutting the brake cable:</strong> brakes also protect healthy tissue, so these drugs can cause immune-related side effects (inflammation of the bowel, thyroid, lung, skin or liver). They are usually managed by pausing the drug and giving steroids. The 2018 Nobel Prize in Physiology or Medicine went to James Allison (CTLA-4) and Tasuku Honjo (PD-1) for this idea.</div>
<details class="reveal"><summary>Test yourself: which brake would you target if the problem is that T cells never got activated in the lymph node?</summary>
<p><b>CTLA-4</b>, the early brake. PD-1 acts later, in the tissue, on T cells that were already primed.</p></details>

<h2>Picture 3 · Bring your own army</h2>
<p>Sometimes the patient's own T cells are not enough. <b>Cell therapy</b> and <b>engagers</b> bring the army in. The key question for each is the one you learned in the MHC rule: <b>does it need MHC to see the tumour?</b></p>
<table>
  <tr><th>Tool</th><th>What it is</th><th>Needs MHC?</th><th>Where it shines</th></tr>
  <tr><td><b>TIL</b></td><td>T cells taken from the tumour, grown to billions, given back</td><td>Yes</td><td>melanoma (an approved TIL product exists)</td></tr>
  <tr><td><b>CAR-T</b></td><td>T cells engineered with an antibody-like receptor for a surface protein</td><td>No</td><td>blood cancers (CD19 targets)</td></tr>
  <tr><td><b>TCR-T</b></td><td>T cells engineered with a real T cell receptor</td><td>Yes (HLA type must match)</td><td>targets inside the cell</td></tr>
  <tr><td><b>T-cell engager</b></td><td>an off-the-shelf antibody with two arms: CD3 on the T cell, a tumour protein on the other</td><td>No</td><td>blood cancers, some solid tumours</td></tr>
</table>
<div class="hooks">
  <div class="hook"><div class="h-top">🚗</div><div class="h-name">CAR = antibody on a T cell</div><div class="h-say">Sees whole proteins on the surface. No MHC needed.</div></div>
  <div class="hook"><div class="h-top">🎟️</div><div class="h-name">TCR-T = real T cell receptor</div><div class="h-say">Reads peptide on MHC, so it is tied to the patient's HLA type.</div></div>
  <div class="hook"><div class="h-top">🧱</div><div class="h-name">Why solid tumours are hard</div><div class="h-say">Antigen is patchy, cells cannot get in, and the environment is hostile.</div></div>
</div>
<div class="mnemonic"><div class="m-icon">🧠</div><div class="m-body"><b>MHC-free: CAR and engagers. MHC-bound: TIL and TCR-T.</b><span class="m-sub">A tumour that hides by losing MHC I can still be seen by a CAR or an engager.</span></div></div>
<details class="reveal"><summary>Test yourself: a tumour loses MHC class I. Which of TIL, CAR-T and an engager still work?</summary>
<p><b>CAR-T and the engager.</b> They recognise a surface protein, so they do not need peptide on MHC. TIL (and TCR-T) read peptide on MHC I, so losing MHC I hides the tumour from them.</p></details>

<h2>Picture 4 · Hot, excluded or cold</h2>
<figure class="diagram" data-diagram="hotCold"><figcaption>Where the T cells are decides what will work. The blue dots keep arriving: they go in (hot), pile up at the wall (excluded) or barely come (cold).</figcaption></figure>
<div class="hooks">
  <div class="hook"><div class="h-top">🔥</div><div class="h-name">Hot</div><div class="h-say">T cells inside. The brake is the problem.</div></div>
  <div class="hook"><div class="h-top">🧱</div><div class="h-name">Excluded</div><div class="h-say">T cells stuck at the wall. The border is the problem.</div></div>
  <div class="hook"><div class="h-top">🏜️</div><div class="h-name">Cold</div><div class="h-say">No T cells. The start of the cycle is the problem.</div></div>
</div>
<p><b>Making cold tumours hot</b> is a big goal. Ideas include radiation (spills antigen), vaccines, calming the suppressive myeloid cells, and drugs that turn antigen presentation back on.</p>
<div class="mnemonic"><div class="m-icon">🧠</div><div class="m-body"><b>Hot = brakes. Excluded = border. Cold = start.</b><span class="m-sub">Name the location of the T cells and you have named the broken step.</span></div></div>
<details class="reveal"><summary>Test yourself: why does anti-PD-1 alone rarely help a cold tumour?</summary>
<p>There are few or no tumour-reading T cells to release. Cutting the brake cable on a car with no engine goes nowhere. The fix has to happen earlier in the cycle.</p></details>

<h2>Picture 5 · Where prostate cancer fits</h2>
<p>Most prostate cancers are <b>cold</b>. Anti-PD-1 on its own helps only a small minority, which is why prostate has been the textbook case of a hard solid tumour for immunotherapy. A few facts to hold:</p>
<ul>
  <li><b>Sipuleucel-T</b> was the first approved therapeutic cancer vaccine (for castration-resistant prostate cancer). It takes the patient's own antigen-presenting cells, loads them with a prostate antigen plus GM-CSF, and gives them back. In the pivotal trial, patients lived about four months longer on average, yet tumour shrinkage and PSA barely moved.</li>
  <li><b>MSI-high / mismatch-repair-deficient</b> tumours carry so many mutations that they look foreign. This is a small slice of prostate cancer, but those patients can use checkpoint antibodies (pembrolizumab is approved for such tumours across cancer types).</li>
  <li><b>Targets under study:</b> PSMA on prostate cells is a popular target for CAR-T cells and bispecific engagers in trials.</li>
  <li><b>Why prostate is cold</b> is partly low mutation load, partly low MHC I, and partly a crowd of suppressive myeloid cells in the tumour and bone.</li>
</ul>
<div class="callout key"><strong>Where your labs touch this:</strong>
<ul>
  <li><b>Haldar lab (RALDH and retinoic acid):</b> RA pushes monocytes toward tumour-associated macrophages instead of dendritic cells. Dendritic cells prime T cells, so fewer DCs means a colder tumour. The idea is that lowering RA could bring DCs back and make checkpoint antibodies work better.</li>
  <li><b>Asangani lab (epigenetics):</b> epigenetic drugs (for example BET or EZH2 inhibitors) can change which genes are on, including antigen-presentation and interferon genes. Whether they can warm up a cold prostate tumour is an open question.</li>
</ul>These are research directions, not settled treatments. Read the papers before quoting them.</div>
<details class="reveal"><summary>Test yourself: a vaccine lengthens survival by months but PSA and scans barely change. How can both be true?</summary>
<p>A vaccine works indirectly and slowly: it trains T cells, and the benefit may show up in survival before it shows up as shrinkage. It is a reminder that "response rate" is not the only way to measure benefit.</p></details>

<div class="callout key"><strong>The five pictures, one line each:</strong>
<ul>
  <li><strong>Match the tool:</strong> find the broken step, then pick brakes, army, handcuffs or lesson plan.</li>
  <li><strong>Two brakes:</strong> CTLA-4 is early (lymph node), PD-1 is late (tumour). No engine, no point releasing the brake.</li>
  <li><strong>Bring your own army:</strong> CAR and engagers are MHC-free; TIL and TCR-T are MHC-bound.</li>
  <li><strong>Hot, excluded, cold:</strong> where the T cells are tells you what will work.</li>
  <li><strong>Prostate:</strong> mostly cold, so the work is about warming it up.</li>
</ul></div>
`,
      quiz: [],
      cards: []
    }
  ]
});
