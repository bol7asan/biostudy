/* Topic: RALDH and retinoic acid biology. Branch 1 content. Quiz and cards: raldh-quiz.js */
registerTopic({
  id: 'raldh',
  title: 'RALDH & Retinoic Acid Biology',
  subtitle: 'The ALDH1A enzymes that make retinoic acid, and what they do in development, immunity and cancer.',
  icon: '🧪',
  color: '#e0752d',
  intro: `
    <p><b>How to use this topic:</b> work through the branches in order, then take each branch quiz.
    Click any diagram to enlarge it.</p>
    <p class="muted">Planned branches: 1 RALDH basics · 2 Tumour-derived RA and immune suppression (Haldar lab papers) · 3 Experiments, models and tools (from the full papers) · 4 RA receptor signalling · 5 Monocytes, macrophages and DCs · 6 RALDH inhibitors in depth · 7 RALDH in prostate cancer. Branches are added on request.</p>`,
  branches: [
    {
      id: 'basics',
      title: 'RALDH Basics',
      summary: 'What RALDH is, the three ALDH1A isoforms, and how vitamin A becomes retinoic acid.',
      content: `
<h2>What is RALDH?</h2>
<p><strong>RALDH</strong> stands for <strong>retinaldehyde dehydrogenase</strong>. These enzymes carry out the second step in making <strong>retinoic acid (RA)</strong> from vitamin A. RA is a signalling molecule: it enters the nucleus and switches genes on.</p>
<p>RALDHs belong to the larger <strong>ALDH (aldehyde dehydrogenase)</strong> superfamily. That is why you will see two naming systems used for the same enzymes.</p>

<h2>Names to learn</h2>
<table class="data">
  <thead><tr><th>RALDH name</th><th>Gene / protein name</th><th>Notes</th></tr></thead>
  <tbody>
    <tr><td><strong>RALDH1</strong></td><td>ALDH1A1</td><td>Cytosolic. Very widely expressed. Also the best-known "ALDH-high" marker in stem-cell studies.</td></tr>
    <tr><td><strong>RALDH2</strong></td><td>ALDH1A2</td><td>Main source of RA in the embryo, and in gut dendritic cells.</td></tr>
    <tr><td><strong>RALDH3</strong></td><td>ALDH1A3</td><td>Important in eye, nose and urogenital development; frequently studied in tumours.</td></tr>
    <tr><td><strong>RALDH4</strong></td><td>ALDH8A1</td><td>Rarer; makes 9-cis RA.</td></tr>
  </tbody>
</table>
<div class="callout tip"><strong>Memory tip:</strong> RALDH1, 2, 3 = ALDH1A<strong>1</strong>, 1A<strong>2</strong>, 1A<strong>3</strong>. The number matches.</div>

<h2>From vitamin A to retinoic acid</h2>
<figure class="diagram" data-diagram="raldhPathway"><figcaption>Retinol is oxidized to retinal, then RALDH makes retinoic acid. RA acts in the nucleus and is cleared by CYP26.</figcaption></figure>
<ol>
  <li><strong>Uptake.</strong> Vitamin A comes from the diet (retinyl esters, or beta-carotene from plants). In blood, retinol travels bound to <strong>RBP4</strong> and enters cells through the receptor <strong>STRA6</strong>. The liver stores it as retinyl esters (made by <strong>LRAT</strong>).</li>
  <li><strong>Step 1: retinol → retinal</strong> by retinol dehydrogenases (<strong>RDH10</strong>) and alcohol dehydrogenases.</li>
  <li><strong>Step 2: retinal → retinoic acid</strong> by <strong>RALDH</strong>. This step is irreversible and generally considered the key control point.</li>
  <li><strong>Signalling.</strong> RA binds <strong>RAR/RXR</strong> receptors and turns on genes with a <strong>RARE</strong> (retinoic acid response element). Covered in Branch 2.</li>
  <li><strong>Clearance.</strong> <strong>CYP26</strong> enzymes break RA down, so signals stay local and short-lived.</li>
</ol>
<div class="callout key"><strong>Key idea:</strong> where RA is made (RALDH) and where it is destroyed (CYP26) together draw the RA "map" in a tissue. Cells that make RA often act on neighbouring cells, not just themselves.</div>

<h2>RALDH is not only about RA</h2>
<ul>
  <li>ALDH enzymes also <strong>detoxify aldehydes</strong>, including lipid peroxidation products, so high ALDH activity protects cells from oxidative stress.</li>
  <li>ALDH1A1 can inactivate some chemotherapy drugs (e.g. the active metabolite of cyclophosphamide). This is one reason ALDH-high cancer cells can be drug-tolerant.</li>
  <li>Because of this, <em>ALDH activity</em> and <em>RA signalling</em> are related but not identical. A good experiment tells them apart.</li>
</ul>

<h2>Why it matters (preview)</h2>
<ul>
  <li><strong>Development:</strong> RA patterns the embryo. Loss of <em>Aldh1a2</em> in mice is lethal around mid-gestation (about E10.5) with heart and body-axis defects.</li>
  <li><strong>Immunity:</strong> gut dendritic cells use RALDH2 to make RA, which tells T and B cells to home to the gut.</li>
  <li><strong>Cancer immunity:</strong> some tumour cells make RA, which reshapes nearby myeloid cells and suppresses anti-tumour immunity (Branch 2).</li>
  <li><strong>Cancer stemness:</strong> ALDH-high cells are often enriched for stem-like features, and ALDH1A isoforms have been linked to aggressive tumours.</li>
</ul>

<div class="callout key"><strong>Key points:</strong>
<ul>
  <li>RALDH1/2/3 = ALDH1A1/1A2/1A3; they convert retinal to retinoic acid.</li>
  <li>Pathway: retinol → (RDH10) retinal → (RALDH) RA → RAR/RXR → RARE genes; CYP26 clears RA.</li>
  <li>The RALDH step is the key control point; CYP26 sets the other end.</li>
  <li>ALDH enzymes also detoxify aldehydes and drugs, separately from RA signalling.</li>
</ul></div>
`,
      quiz: [],
      cards: []
    }
  ]
});
