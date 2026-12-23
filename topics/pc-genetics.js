/* Prostate cancer · Branch 5: Molecular Genetics (content). Quiz and cards are in pc-genetics-quiz.js */
(function () {
  const t = TOPICS.find(x => x.id === 'prostate-cancer');
  t.branches.push({
    id: 'genetics',
    title: 'Molecular Genetics',
    summary: 'The gene changes that drive prostate cancer: fusions, tumour suppressors, DNA repair, and AR itself.',
    content: `
<h2>The big picture</h2>
<p>Prostate cancer is driven by a fairly small set of recurring gene changes. Some happen <strong>early</strong> (they start the cancer) and some <strong>late</strong> (they appear as the cancer becomes aggressive or resistant to treatment). Two ideas help organize everything:</p>
<ul>
  <li><strong>Oncogenes</strong> are "gas pedals". A change turns them on too much (e.g. <em>ERG</em>, <em>MYC</em>, <em>AR</em>).</li>
  <li><strong>Tumour suppressors</strong> are "brakes". A change switches them off (e.g. <em>PTEN</em>, <em>TP53</em>, <em>RB1</em>).</li>
</ul>
<div class="callout key"><strong>Typical pattern:</strong> primary tumours are driven mostly by fusions and a few mutations, with relatively <em>few</em> point mutations. Advanced tumours gain many more copy-number changes and alterations in AR, TP53, RB1 and DNA repair genes.</div>

<h2>Early events</h2>
<h3>TMPRSS2–ERG gene fusion</h3>
<p><em>TMPRSS2</em> is a gene whose promoter is switched on by androgens. <em>ERG</em> is a gene that is normally off in prostate cells. A deletion or rearrangement on chromosome 21 puts <em>ERG</em> under the control of the <em>TMPRSS2</em> promoter, so androgens now turn on ERG.</p>
<figure class="diagram" data-diagram="fusion"></figure>
<ul>
  <li>Found in roughly <strong>40–50%</strong> of prostate cancers in Western populations (less common in some other populations).</li>
  <li>Present in early lesions, so it is considered an <strong>early</strong> event.</li>
  <li>Alone it is not enough: it usually needs a partner such as <strong>PTEN loss</strong> to cause cancer.</li>
  <li>Other <em>ETS</em> family genes (<em>ETV1, ETV4, FLI1</em>) can fuse in a similar way, in a smaller share of cases.</li>
</ul>

<h3>SPOP mutation</h3>
<p><em>SPOP</em> helps tag proteins for destruction. Mutations (about <strong>10%</strong> of primary tumours) stop it from removing certain proteins, including some that help AR signalling. SPOP-mutant tumours tend to be <strong>ERG-negative</strong>: the two are largely mutually exclusive, which suggests they define different subtypes.</p>

<h3>FOXA1 and chromosome 8</h3>
<ul>
  <li><strong>FOXA1</strong> is a "pioneer factor" that opens chromatin so AR can bind. Mutations in it reshape where AR acts.</li>
  <li><strong>NKX3-1</strong> (chromosome 8p) is lost very early. It normally helps keep prostate cells differentiated.</li>
  <li><strong>MYC</strong> (chromosome 8q) is often gained, pushing growth.</li>
</ul>

<h2>The tumour suppressors</h2>
<table class="data">
  <thead><tr><th>Gene</th><th>Normal job</th><th>What goes wrong</th><th>When</th></tr></thead>
  <tbody>
    <tr><td><strong>PTEN</strong></td><td>Blocks the PI3K–AKT growth and survival pathway</td><td>Deleted or mutated, so AKT is always on. Roughly 20% of primaries, higher in advanced disease.</td><td>Early to mid</td></tr>
    <tr><td><strong>TP53</strong></td><td>"Guardian of the genome": stops or kills cells with damaged DNA</td><td>Lost, so damaged cells keep dividing</td><td>Late</td></tr>
    <tr><td><strong>RB1</strong></td><td>Brake on the cell cycle</td><td>Lost, often together with TP53. Linked to neuroendocrine change.</td><td>Late</td></tr>
  </tbody>
</table>
<div class="callout tip"><strong>Memory tip:</strong> <strong>PTEN</strong> = early, common. <strong>TP53 + RB1</strong> together = late, aggressive, and a warning sign for neuroendocrine transformation (covered in Branch 6).</div>

<h2>DNA repair genes</h2>
<p>About <strong>20–25%</strong> of metastatic tumours carry changes in DNA repair genes, and some are <em>inherited</em>.</p>
<ul>
  <li><strong>Homologous recombination repair (HRR):</strong> <em>BRCA2, BRCA1, ATM, CDK12, PALB2</em>. <em>BRCA2</em> is the most important; germline carriers have a higher risk of <strong>aggressive</strong> disease.</li>
  <li><strong>Mismatch repair (MMR):</strong> <em>MLH1, MSH2, MSH6, PMS2</em>. Loss causes a "hypermutated" tumour (MSI-high), which is rare (&lt;5%).</li>
</ul>
<div class="callout key"><strong>Why it matters:</strong> cells that cannot repair double-strand breaks depend on a backup system (PARP). Blocking PARP then kills them. This idea is called <strong>synthetic lethality</strong>, so HRR-mutant tumours can respond to <strong>PARP inhibitors</strong>. MSI-high tumours can respond to <strong>immune checkpoint inhibitors</strong>.</div>

<h2>Late events: the androgen receptor itself</h2>
<p>After androgen-lowering treatment, tumours often change <em>AR</em> to keep it working:</p>
<ul>
  <li><strong>Amplification:</strong> many extra copies of <em>AR</em> (and of its enhancer), so cells respond to very little androgen. Seen in around half of resistant tumours.</li>
  <li><strong>Point mutations</strong> in the ligand-binding domain (e.g. <em>T878A, L702H</em>) that let other molecules activate AR.</li>
  <li><strong>Splice variants</strong> such as <strong>AR-V7</strong>: the receptor lacks its ligand-binding domain, so it is always on and drugs that target that domain cannot reach it.</li>
</ul>
<p>These are the main reasons resistance develops (more in Branch 6).</p>

<h2>Inherited risk</h2>
<ul>
  <li>Around <strong>10%</strong> of men with metastatic disease carry a germline (inherited) DNA repair mutation, most often in <em>BRCA2</em>.</li>
  <li><em>HOXB13</em> (G84E) is a rare inherited variant linked to early-onset, familial prostate cancer.</li>
  <li>Family history of prostate, breast or ovarian cancer is a prompt for genetic counselling and testing.</li>
</ul>

<h2>Timeline of events</h2>
<table class="data">
  <thead><tr><th>Stage</th><th>Typical changes</th></tr></thead>
  <tbody>
    <tr><td>Early lesion (PIN)</td><td>NKX3-1 loss, TMPRSS2–ERG, SPOP mutation</td></tr>
    <tr><td>Localized cancer</td><td>PTEN loss, MYC gain, FOXA1 mutations</td></tr>
    <tr><td>Metastatic, hormone-sensitive</td><td>More copy-number changes, DNA repair gene loss</td></tr>
    <tr><td>Castration-resistant</td><td>AR amplification, mutations and AR-V7, TP53 and RB1 loss</td></tr>
  </tbody>
</table>

<div class="callout key"><strong>Key points:</strong>
<ul>
  <li>TMPRSS2–ERG is the classic <em>early</em> fusion (about half of cases); SPOP mutation marks a separate subtype.</li>
  <li>PTEN loss is the common early tumour suppressor hit; TP53 and RB1 loss are <em>late</em> and aggressive.</li>
  <li>BRCA2 and other HRR genes (often inherited) predict response to PARP inhibitors.</li>
  <li>AR amplification, mutation and AR-V7 drive resistance to androgen-targeted therapy.</li>
</ul></div>
`,
    quiz: [],
    cards: []
  });
})();
