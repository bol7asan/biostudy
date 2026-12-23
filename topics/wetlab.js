/* Topic: Wet Lab & Experiments. Branch 1 content. Quiz and cards: wetlab-quiz.js */
registerTopic({
  id: 'wetlab',
  title: 'Wet Lab & Experiments',
  subtitle: 'How experiments are designed, run and read, with the logic behind each method.',
  icon: '🔬',
  color: '#8b5cf6',
  intro: `
    <p><b>How to use this topic:</b> look at the picture in each section first, then read the few lines under it.
    This topic teaches the <b>logic</b> of each method (what it measures, which controls it needs, how it fails), not step-by-step protocols. Your lab's own protocols always win on volumes and timings.</p>
    <p class="muted">Planned branches: 1 Thinking like an experimenter · 2 Cell culture · 3 RNA and DNA · 4 Protein · 5 Chromatin and epigenomics · 6 Drug and degrader experiments · 7 Proteomics and metabolomics · 8 Flow cytometry · 9 Perturbing a gene · 10 Mouse experiments. Branches are added on request.</p>`,
  branches: [
    {
      id: 'thinking',
      title: 'Thinking Like an Experimenter',
      summary: 'Five pictures: the shape of an experiment, controls, replicates, the right test, and the rescue.',
      content: `
<div class="bigidea"><b>The whole branch in one line:</b> an experiment is a <b>fair fight</b>. Change <b>one thing</b>, include <b>controls</b> that prove the test works, count only <b>independent samples</b>, pick the <b>right test</b>, and then prove it by <b>taking it away and putting it back</b>.</div>

<h2>Picture 1 · The shape of an experiment</h2>
<figure class="diagram" data-diagram="expLogic"><figcaption>Animated: the orange dot walks through the five steps. The grey box shows the heart of it: two groups identical in every way except one.</figcaption></figure>
<div class="hooks">
  <div class="hook"><div class="h-top">❓</div><div class="h-name">Ask before you pipette</div><div class="h-say">Write the question and your prediction first. It stops you reading the result however you like afterwards.</div></div>
  <div class="hook"><div class="h-top">☝️</div><div class="h-name">One thing at a time</div><div class="h-say">If drug and cell line both change, you cannot say which did it.</div></div>
  <div class="hook"><div class="h-top">🙈</div><div class="h-name">Blind and randomise</div><div class="h-say">Do not know which sample is which while scoring, and let chance decide which animal gets which treatment.</div></div>
</div>
<div class="mnemonic"><div class="m-icon">🧠</div><div class="m-body"><b>One change, one comparison.</b><span class="m-sub">If you can say in one sentence what differs between your two groups, the experiment is probably well designed. If you need two sentences, it is not.</span></div></div>
<details class="reveal"><summary>Test yourself: you treat LNCaP cells with a drug and compare them with untreated PC-3 cells. What is wrong?</summary>
<p>Two things differ: the <b>drug</b> and the <b>cell line</b>. You cannot tell which one explains the result. Compare LNCaP with drug against LNCaP with vehicle.</p></details>

<h2>Picture 2 · Controls: proving the test can say yes and no</h2>
<figure class="diagram" data-diagram="controlsBars"><figcaption>Four groups for one drug experiment. Notice what the test drug is compared with.</figcaption></figure>
<div class="mnemonic"><div class="m-icon">✉️</div><div class="m-body"><b>The vehicle is the empty envelope.</b><span class="m-sub">Drugs arrive dissolved in something (often DMSO). The vehicle group gets the empty envelope. If it hurts the cells, the drug is not the culprit. Always compare drug with vehicle.</span></div></div>
<table>
  <thead><tr><th>Control</th><th>What it is</th><th>What it tells you</th></tr></thead>
  <tbody>
    <tr><td><b>Negative</b></td><td>Should do nothing: vehicle, an inactive compound, or an AR-negative cell line for an AR drug</td><td>Your readout is not producing false positives</td></tr>
    <tr><td><b>Positive</b></td><td>Should clearly work: a known toxic drug, or a sample known to carry the target</td><td>The assay is capable of showing an effect at all</td></tr>
    <tr><td><b>Loading / normalising</b></td><td>Something that should not change (e.g. a housekeeping protein, total cell number)</td><td>Equal amounts went in, so differences are real</td></tr>
  </tbody>
</table>
<details class="reveal"><summary>Test yourself: both your drug group and your vehicle group show fewer cells than untreated. What do you conclude?</summary>
<p>The <b>vehicle</b> is damaging the cells (for example, too much DMSO). The "drug effect" is at least partly a solvent effect. Lower the vehicle concentration and repeat.</p></details>
<details class="reveal"><summary>Test yourself: your drug does nothing, and so does the positive control. What now?</summary>
<p>The <b>assay</b> is not working, so the "no effect" result is meaningless. Fix the assay before you trust any negative result.</p></details>

<h2>Picture 3 · Replicates: what counts as n?</h2>
<figure class="diagram" data-diagram="replicates"><figcaption>Three mice are three samples. One mouse measured three times is still one sample.</figcaption></figure>
<div class="mnemonic"><div class="m-icon">🧮</div><div class="m-body"><b>Three wells from one flask is one sample, measured three times.</b><span class="m-sub">Technical replicates reduce pipetting noise. Only biological replicates (independent animals, or independent experiments on different days) tell you the result is reproducible. Treating technical replicates as n is called <i>pseudoreplication</i> and makes p-values look better than they are.</span></div></div>
<ul>
  <li><strong>Cell lines:</strong> a biological replicate is usually a separate experiment, done on a different day with fresh cells, not extra wells in one plate.</li>
  <li><strong>Mice:</strong> one animal is one n. Several tumours from the same mouse are not independent.</li>
  <li><strong>Always say what n is</strong> in a figure legend, e.g. "n = 3 independent experiments".</li>
</ul>
<details class="reveal"><summary>Test yourself: you plate one flask of cells into 12 wells and measure each. How big is your n?</summary>
<p><b>n = 1.</b> All 12 wells share the same flask. Repeat the whole experiment on independent days to build n.</p></details>

<h2>Picture 4 · Reading the numbers</h2>
<figure class="diagram" data-diagram="testPicker"><figcaption>Decide which test by asking what you are comparing.</figcaption></figure>
<div class="mnemonic"><div class="m-icon">🧠</div><div class="m-body"><b>Two groups: t. Three or more: ANOVA. Time to event: log-rank.</b><span class="m-sub">Running many t-tests instead of one ANOVA inflates false positives: the more comparisons you make, the more likely one looks "significant" by chance.</span></div></div>
<h3>Three things people get wrong</h3>
<ul>
  <li><strong>p-value:</strong> the chance of seeing a difference this big <em>if there were really no effect</em>. It is <b>not</b> the probability that your hypothesis is true, and p = 0.049 is not magic compared with p = 0.051.</li>
  <li><strong>Error bars:</strong> <b>SD</b> shows how spread out the data are. <b>SEM</b> (= SD ÷ √n) shows how precisely the mean is known and shrinks as n grows, so it makes data look tighter. State which you used.</li>
  <li><strong>Size matters:</strong> a tiny effect can be "significant" with a huge n. Ask how big the change is, not just whether p is small.</li>
</ul>
<details class="reveal"><summary>Test yourself: you compare control with three doses of a drug. Which test?</summary>
<p><b>One-way ANOVA</b> with a post-test such as <b>Dunnett</b> (each dose vs control). Not three separate t-tests.</p></details>
<details class="reveal"><summary>Test yourself: you want to compare how long mice survive on two treatments. Which test?</summary>
<p><b>Kaplan–Meier curves compared with the log-rank test.</b> Survival is time to an event, and some animals are still alive at the end (censored).</p></details>

<h2>Picture 5 · Take it away, put it back</h2>
<figure class="diagram" data-diagram="rescue"><figcaption>Animated: the green bar rises when the gene is restored. A result that you can both remove and restore is far more convincing.</figcaption></figure>
<div class="mnemonic"><div class="m-icon">🔁</div><div class="m-body"><b>Take it away, put it back.</b><span class="m-sub">Loss of function shows the gene is needed. Rescue shows the effect is really that gene and not an off-target accident. This logic appears in the NSD2 and AR work from the Asangani lab.</span></div></div>
<ul>
  <li><strong>Two independent tools:</strong> if two different siRNAs (or two guides) give the same result, off-target effects are unlikely.</li>
  <li><strong>Two different methods:</strong> a drug and a genetic knockdown agreeing is stronger than either alone.</li>
  <li><strong>Repeat it:</strong> one run of an experiment is a hint. Independent repeats make it a result.</li>
</ul>
<details class="reveal"><summary>Test yourself: knocking down gene X slows growth. What is the single most convincing next experiment?</summary>
<p>A <b>rescue</b>: re-express a version of X that the siRNA cannot cut and show growth returns. A second, independent siRNA is a quick additional check.</p></details>

<h2>Bias-killers and traps</h2>
<div class="hooks">
  <div class="hook"><div class="h-top">🍒</div><div class="h-name">Cherry-picking</div><div class="h-say">Showing the one blot or the one good field. Show representative images and quantify all replicates.</div></div>
  <div class="hook"><div class="h-top">🎰</div><div class="h-name">p-hacking</div><div class="h-say">Trying tests and subsets until one gives p &lt; 0.05. Decide the analysis in advance.</div></div>
  <div class="hook"><div class="h-top">🧱</div><div class="h-name">Batch and edge effects</div><div class="h-say">Outer wells of a plate dry out. Do not put all controls on one plate and all treated on another.</div></div>
</div>

<div class="callout key"><b>Key points</b>
<ul>
  <li><strong>One change, one comparison:</strong> everything else identical.</li>
  <li><strong>Compare the drug with the vehicle,</strong> not with untreated.</li>
  <li><strong>Positive control proves the assay can say yes. Negative control proves it does not always say yes.</strong></li>
  <li><strong>n = independent samples.</strong> Technical replicates do not count.</li>
  <li><strong>Test:</strong> two groups t, three or more ANOVA, survival log-rank, counts Fisher.</li>
  <li><strong>Rescue:</strong> take it away, put it back.</li>
</ul></div>
`,
      quiz: [],
      cards: []
    }
  ]
});
