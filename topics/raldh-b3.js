/* RALDH topic · Branch 3: experiments, models and tools (from the two full papers) */
(function () {
  const t = TOPICS.find(x => x.id === 'raldh');
  t.branches.push({
    id: 'methods',
    title: 'Experiments, Models & Tools',
    summary: 'How the Haldar-lab papers measured RA, blocked it, and tested the effect, plus the compounds, mouse lines and caveats.',
    content: `
<div class="callout tip"><strong>Source:</strong> full text of Devalaraja et al., <em>Cell</em> 2020 (<a href="https://doi.org/10.1016/j.cell.2020.02.042" target="_blank" rel="noopener">doi</a>) and Yu et al., <em>Cancer Immunol Res</em> 2024 (<a href="https://doi.org/10.1158/2326-6066.CIR-22-1023" target="_blank" rel="noopener">doi</a>). I could read the text but not the figures, so check figure-level details in the papers.</div>

<h2>How they measured RALDH and RA</h2>
<table class="data">
  <thead><tr><th>Readout</th><th>What it tells you</th><th>Caution</th></tr></thead>
  <tbody>
    <tr><td><strong>ALDEFLUOR / AldeRed</strong> (fluorescent ALDH activity assay, flow cytometry)</td><td>Which cells have ALDH enzyme activity, so likely make RA</td><td>Measures the whole ALDH family, not just RALDH. In sarcoma they checked that RALDH transcripts were the ALDH genes enriched in positive cells.</td></tr>
    <tr><td><strong>LC/MS for ATRA</strong></td><td>Directly quantifies all-trans retinoic acid, the dominant active form</td><td>Best direct proof of RA levels</td></tr>
    <tr><td><strong>qRT-PCR / RNA-seq / scRNA-seq</strong></td><td>Which RALDH isozyme, and in which cell type (TCGA, patient samples, single-cell HCC atlas)</td><td>RNA is not activity</td></tr>
    <tr><td><strong>Immunohistochemistry</strong></td><td>RALDH1 protein in HCC vs unrelated tumours</td><td></td></tr>
    <tr><td><strong>CRISPR/Cas9 knockout</strong></td><td>Shows an enzyme is needed: RALDH1-KO cut AldeRed activity</td><td>Deleting <em>Raldh3</em> alone raised Raldh1 (compensation), so they made a <em>Raldh1/3 double KO</em></td></tr>
  </tbody>
</table>
<div class="callout key"><strong>Lesson:</strong> use several readouts together: activity assay, direct RA measurement, and genetic loss. Isozymes can compensate for each other.</div>

<h2>Models used</h2>
<table class="data">
  <thead><tr><th>Paper</th><th>Models</th></tr></thead>
  <tbody>
    <tr><td>2020</td><td>Three mouse sarcomas: synovial sarcoma (SYT-SSX fusion), UPS (p53 loss + KRAS), fibrosarcoma (transplanted). Lineage tracing with LysM-Cre; Rosa26-tdTomato; Zbtb46-GFP to mark DCs; Ccr2 KO (no monocytes); Batf3 KO (no cDC1). B16 melanoma as a low-RA negative control.</td></tr>
    <tr><td>2024</td><td>Human HCC lines (Huh7, Huh1, SNU398) in immunodeficient mice; murine HCC lines (Hepa 1-6, Hep55); RALDH1-KO mice; myeloid-specific dominant-negative RAR (LysM-Cre × dnRAR-flox); macrophage depletion with clodronate liposomes</td></tr>
  </tbody>
</table>

<h2>Key experiments, in plain terms</h2>
<h3>2020: building the argument</h3>
<ol>
  <li><strong>Who suppresses T cells?</strong> TAMs and monocytes suppressed T cell proliferation (TAMs about 2-3x more); DCs stimulated it.</li>
  <li><strong>Where do TAMs come from?</strong> Lineage tracing showed monocytes made most TAMs but few DCs. Intratumoral monocytes could still become DCs in a dish with GM-CSF and IL-4, so the TME is steering them.</li>
  <li><strong>Is RA the signal?</strong> ATRA was higher in all sarcomas; tumour cells made it; adding RA to monocytes blocked DC and promoted macrophage differentiation. The RAR agonist CH55 copied RA, and the pan-RAR inverse agonist <strong>BMS493</strong> blocked it, so RA works through RAR.</li>
  <li><strong>Mechanism:</strong> RA lowered <em>Irf4</em>. Irf4-deficient cells were already suppressive and RA added nothing; overexpressing Irf4 rescued DC formation.</li>
  <li><strong>Loss of function in vivo:</strong> Raldh1/3 DKO tumours had fewer TAMs, more activated antigen-presenting cells, more IFNγ-producing T cells, smaller size and longer survival. Re-expressing Raldh2 restored tumour growth, proving it was RA.</li>
  <li><strong>Which immune cells are needed?</strong> Depleting CD4 or CD8 T cells restored DKO tumour growth; DKO tumours grew faster in Batf3 KO mice, so cDC1 cross-presentation was needed.</li>
  <li><strong>Therapy:</strong> anti-PD-1 caused regression of DKO tumours; survivors rejected re-challenge. Intratumoral BMS493 synergized with anti-PD-1 in fibrosarcoma and UPS, but not in B16 melanoma, which makes little RA.</li>
</ol>

<h3>2024: from pathway to drug</h3>
<ol>
  <li><strong>Show HCC makes RA via RALDH1</strong> (TCGA, IHC, scRNA-seq, five human lines, AldeRed, LC/MS).</li>
  <li><strong>Inhibitors:</strong> <strong>C86 (NCT-505)</strong> and <strong>C91 (NCT-506)</strong> are potent human RALDH1 inhibitors (nanomolar). They do <em>not</em> inhibit mouse RALDH1, so mouse experiments use <strong>C99</strong>, which is weaker (micromolar).</li>
  <li><strong>Monocyte fate:</strong> HCC cells or their conditioned medium suppressed DC differentiation; pre-treating HCC cells with C86 or knocking out RALDH1 reversed it.</li>
  <li><strong>Macrophage function (new):</strong> RA-treated macrophages sped up tumour growth and made a soluble factor that promoted tumour cell proliferation (candidate: Lipocalin-2). Blocking RAR with BMS493 reversed it.</li>
  <li><strong>On-target proof:</strong> RALDH1-KO tumours grew slower and did not respond further to C86. Macrophage depletion removed the benefit of C99. A fibrosarcoma with both Raldh1 and Raldh3 did not respond to C99 (not RALDH1-dependent).</li>
  <li><strong>Safety:</strong> RALDH1-KO mice were normal; no off-target concerns in a standard panel; good pharmacokinetics by intraperitoneal dosing.</li>
</ol>

<h2>Compounds and tools to know</h2>
<table class="data">
  <thead><tr><th>Name</th><th>What it is</th></tr></thead>
  <tbody>
    <tr><td><strong>C86 / NCT-505, C91 / NCT-506</strong></td><td>Potent RALDH1-selective inhibitors; human-specific</td></tr>
    <tr><td><strong>C99</strong></td><td>Weaker RALDH1 inhibitor that works on mouse</td></tr>
    <tr><td><strong>BMS493</strong></td><td>Pan-RAR inverse agonist (blocks RA signalling)</td></tr>
    <tr><td><strong>CH55</strong></td><td>RAR agonist (mimics RA)</td></tr>
    <tr><td><strong>dnRAR-flox × LysM-Cre</strong></td><td>Mouse that blocks RAR signalling only in myeloid cells</td></tr>
    <tr><td><strong>Clodronate liposomes</strong></td><td>Deplete macrophages</td></tr>
    <tr><td><strong>Anti-PD-1</strong></td><td>Checkpoint blocker used in combination</td></tr>
  </tbody>
</table>

<h2>Resistance, caveats and open questions</h2>
<ul>
  <li><strong>Compensation:</strong> deleting one RALDH raises another; blocking RAR signalling raised Raldh1 and Raldh3 in tumours (possible resistance).</li>
  <li><strong>Not every tumour:</strong> the pathway matters where tumour cells make RA (sarcoma, HCC), not in RA-low tumours like B16.</li>
  <li><strong>Systemic RA blockade is risky</strong> because RA is a key morphogen, so the authors prefer targeting RALDH isozymes the tumour depends on. Normal liver has all three RALDHs, while HCC mostly relies on RALDH1.</li>
  <li><strong>Species specificity</strong> of C86/C91 complicates toxicology and T cell studies.</li>
  <li><strong>Other RA sources:</strong> tumour cells are the main source in these models, but fibroblasts or other cells could be RA producers in other tumours.</li>
  <li><strong>RA and DCs depend on ontogeny:</strong> RA suppresses monocyte-derived DCs but did not suppress cDC development in Flt3 cultures.</li>
</ul>

<div class="callout key"><strong>Key points:</strong>
<ul>
  <li>Prove RA involvement with activity assay + direct ATRA measurement + genetic loss (and watch for isozyme compensation).</li>
  <li>RA works through RAR; BMS493 blocks it and CH55 mimics it.</li>
  <li>IL-13 (from T cells) can induce tumour Raldh; RA lowers Irf4, so fewer moDCs and more TAMs.</li>
  <li>C86/C91 are human-specific RALDH1 inhibitors; C99 is the mouse-active, weaker one.</li>
  <li>RALDH1 loss slows HCC through macrophages even without T cells; T cells and anti-PD-1 add more.</li>
</ul></div>
`,
    quiz: [],
    cards: []
  });
})();
