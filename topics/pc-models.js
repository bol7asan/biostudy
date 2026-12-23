/* Prostate cancer · Branch: Cell Lines & Experimental Models (content). Quiz and cards are in pc-models-quiz.js */
(function () {
  const t = TOPICS.find(x => x.id === 'prostate-cancer');
  t.branches.push({
    id: 'models',
    title: 'Cell Lines & Experimental Models',
    summary: 'The five classic cell lines on one map, and the ladder from dish to organoid to mouse: what each can and cannot tell you.',
    content: `
<div class="bigidea"><b>The whole branch in one line:</b> every model is a trade between <b>easy</b> and <b>realistic</b>. Know the <b>five cell lines</b> by their AR status, and always ask <b>"does this model have an immune system?"</b></div>

<h2>Picture 1 · The ladder</h2>
<figure class="diagram" data-diagram="modelLadder"><figcaption>Animated: the orange dot climbs from the dish up to the mouse. Each step is more realistic, slower and costlier. Only the last step has a working immune system.</figcaption></figure>
<div class="hooks">
  <div class="hook"><div class="h-top">🥣</div><div class="h-name">Dish</div><div class="h-say">One cell type, endless copies. Great for "does X switch Y on?"</div></div>
  <div class="hook"><div class="h-top">🫧</div><div class="h-name">Organoid</div><div class="h-say">A mini-gland in a gel. Cells organise themselves like the real tissue.</div></div>
  <div class="hook"><div class="h-top">🐭</div><div class="h-name">Mouse</div><div class="h-say">A whole body: blood supply, bone, and (sometimes) immunity.</div></div>
</div>
<div class="mnemonic"><div class="m-icon">⚖️</div><div class="m-body"><b>Easy or real: you can never have both.</b><span class="m-sub">Start in the dish to find an effect, then climb the ladder to see whether it survives in a living animal.</span></div></div>
<details class="reveal"><summary>Test yourself: why can't a human cell line in a normal "nude" mouse tell you about immunotherapy?</summary>
<p>The mouse has to be <b>immune-deficient</b> or it would reject the human cells. With no working immune system there is nothing for an immune drug to act on. For immune questions you need a <b>mouse tumour in a mouse with a normal immune system</b>.</p></details>

<h2>Picture 2 · The five cell lines on one map</h2>
<figure class="diagram" data-diagram="lineMap"><figcaption>Left to right: from dependent on androgen to completely independent of it. The orange dot sweeps along the spectrum.</figcaption></figure>
<div class="mnemonic"><div class="m-icon">🧠</div><div class="m-body"><b>L and V have AR. P and D don't.</b><span class="m-sub">LNCaP and VCaP are AR-positive. PC-3 and DU145 are AR-negative. 22Rv1 sits in the middle: AR is on but it is drug-resistant.</span></div></div>
<div class="mnemonic"><div class="m-icon">📍</div><div class="m-body"><b>L = Lymph node. V = Vertebra. D = Dura (brain).</b><span class="m-sub">Those three tell you where the original metastasis was. PC-3 is the leftover: bone.</span></div></div>

<table>
  <thead><tr><th>Line</th><th>Came from</th><th>AR / PSA</th><th>Remember it for</th></tr></thead>
  <tbody>
    <tr><td><b>LNCaP</b></td><td>Lymph node metastasis</td><td>AR+ (mutant T877A), PSA+</td><td>The classic androgen-responsive line. PTEN-null. Add androgen and it grows and makes PSA.</td></tr>
    <tr><td><b>VCaP</b></td><td>Vertebral (bone) metastasis</td><td>AR+ and amplified, PSA+</td><td>Carries the <b>TMPRSS2–ERG fusion</b>, so it is the standard ERG-positive model.</td></tr>
    <tr><td><b>22Rv1</b></td><td>A xenograft that relapsed after castration</td><td>AR+ with <b>AR-V7</b>, weak PSA</td><td>Castration-resistant, relatively resistant to enzalutamide because AR-V7 has no ligand-binding domain.</td></tr>
    <tr><td><b>PC-3</b></td><td>Bone metastasis</td><td>AR−, PSA−</td><td>Androgen-independent and aggressive. PTEN and TP53 lost.</td></tr>
    <tr><td><b>DU145</b></td><td>Brain metastasis</td><td>AR−, PSA−</td><td>Androgen-independent, RB1 lost. Used as an AR-negative control.</td></tr>
  </tbody>
</table>
<details class="reveal"><summary>Test yourself: you want to test an AR inhibitor. Which line is the sensible positive control, and which is the negative control?</summary>
<p>Positive: <b>LNCaP</b> or <b>VCaP</b> (AR-dependent, so the drug should bite). Negative: <b>PC-3</b> or <b>DU145</b> (no AR, so the drug has no target and growth should not change).</p></details>

<h3>Useful relatives</h3>
<ul>
  <li><strong>C4-2 / C4-2B:</strong> made by growing LNCaP in castrated mice. They are castration-resistant versions of the same genetic background, so they are a good "before and after" pair.</li>
  <li><strong>NCI-H660:</strong> an AR-negative neuroendocrine line, the model for the NEPC end of the disease.</li>
  <li><strong>RWPE-1, PNT2:</strong> immortalised non-cancer prostate cells, used as "normal-like" controls.</li>
</ul>

<h2>Picture 3 · The mouse step</h2>
<p>Mouse models split into two families, and the split is all about the <b>immune system</b>:</p>
<table>
  <thead><tr><th>Family</th><th>Examples</th><th>Immune system?</th><th>Best for</th></tr></thead>
  <tbody>
    <tr><td><b>Xenograft</b> (human cells in an immune-deficient mouse)</td><td>LNCaP, VCaP, 22Rv1 or PC-3 injected into nude / NSG mice; patient-derived xenografts (PDX)</td><td><span class="muted">None</span></td><td>Testing a drug on <b>human</b> tumour cells, growth, spread to bone</td></tr>
    <tr><td><b>GEMM</b> (genetically engineered mouse)</td><td>Pten loss (adenocarcinoma), Hi-Myc, TRAMP, Pten + Trp53 double loss</td><td><b>Intact</b></td><td>How a tumour <b>arises</b> in its own tissue, and immune questions</td></tr>
    <tr><td><b>Syngeneic</b> (mouse tumour cells in a mouse of the same strain)</td><td>MyC-CaP in FVB mice, TRAMP-C cells and RM-1 in C57BL/6</td><td><b>Intact</b></td><td>Fast immunotherapy and tumour-microenvironment experiments</td></tr>
  </tbody>
</table>
<div class="mnemonic"><div class="m-icon">🛡️</div><div class="m-body"><b>Human cells need a weak mouse. Mouse cells can use a strong one.</b><span class="m-sub">A normal mouse would reject human cells. So human lines go into immune-deficient hosts, and anything about T cells or macrophages needs mouse cells in a normal mouse.</span></div></div>

<h3>Mouse GEMMs in one line each</h3>
<ul>
  <li><strong>Pten loss in prostate:</strong> the PI3K "brake" is gone, so the gland goes through PIN (a pre-cancer) to adenocarcinoma. Pten + Trp53 together is more aggressive.</li>
  <li><strong>Hi-Myc:</strong> MYC driven by a prostate-specific promoter, giving adenocarcinoma.</li>
  <li><strong>TRAMP:</strong> SV40 large T antigen driven by the probasin (androgen-responsive) promoter. It often gives aggressive tumours with neuroendocrine features.</li>
</ul>
<details class="reveal"><summary>Test yourself: you want to know whether blocking a macrophage pathway helps T cells attack the tumour. Which family?</summary>
<p><b>Syngeneic or GEMM.</b> Those have an intact immune system, so macrophages and T cells exist and can respond. A nude-mouse xenograft cannot answer this question.</p></details>

<h2>Picture 4 · What can go wrong</h2>
<div class="hooks">
  <div class="hook"><div class="h-top">🧬</div><div class="h-name">Wrong cells</div><div class="h-say">Lines get mixed up or drift. Check identity by STR profiling.</div></div>
  <div class="hook"><div class="h-top">🦠</div><div class="h-name">Mycoplasma</div><div class="h-say">An invisible contaminant that changes how cells behave. Test regularly.</div></div>
  <div class="hook"><div class="h-top">🧫</div><div class="h-name">Hidden hormones</div><div class="h-say">Normal serum contains androgens. Use charcoal-stripped serum for androgen experiments.</div></div>
</div>
<ul>
  <li><strong>Charcoal-stripped serum (CSS)</strong> has hormones removed, so you start from "androgen-free" and then add back <strong>DHT</strong> or the stable synthetic androgen <strong>R1881</strong> on purpose.</li>
  <li><strong>Cell lines are not patients.</strong> They are one person's tumour, grown for decades. They tell you about a mechanism, not about how common it is.</li>
  <li><strong>Organoids</strong> from patient biopsies are more faithful, but they are harder to establish, and growth from primary tumours is hard.</li>
  <li><strong>The mouse prostate is not the human prostate.</strong> It has lobes rather than one gland, and mice rarely get prostate cancer on their own, hence the engineered models.</li>
</ul>
<details class="reveal"><summary>Test yourself: your LNCaP cells grow just as well with no androgen added. What is the first thing to check?</summary>
<p>Whether you used <b>normal serum</b>. It contains androgens, so the cells were never androgen-starved. Switch to charcoal-stripped serum and repeat.</p></details>

<div class="callout key"><b>Key points</b>
<ul>
  <li><strong>Ladder:</strong> dish → organoid → mouse. More realistic means slower and costlier.</li>
  <li><strong>Map:</strong> LNCaP and VCaP have AR; 22Rv1 has AR-V7; PC-3 and DU145 have no AR.</li>
  <li><strong>Site of origin:</strong> L = lymph node, V = vertebra, D = dura (brain), PC-3 = bone.</li>
  <li><strong>Immune rule:</strong> xenografts have no immune system; GEMMs and syngeneic models do.</li>
  <li><strong>Practical:</strong> use charcoal-stripped serum for androgen experiments, authenticate lines, test for mycoplasma.</li>
</ul></div>
`,
    quiz: [],
    cards: []
  });
})();
