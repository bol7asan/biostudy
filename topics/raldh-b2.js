/* RALDH topic · Branch 2: tumour-derived RA and immune suppression */
(function () {
  const t = TOPICS.find(x => x.id === 'raldh');
  t.branches.push({
    id: 'immune',
    title: 'Tumour RA & Immune Suppression',
    summary: 'How tumour cells use RALDH to make retinoic acid that reshapes myeloid cells, and why inhibiting RALDH is a therapy idea.',
    content: `
<h2>A surprising twist</h2>
<p>Retinoic acid (RA) has long been thought of as an <em>anti-cancer</em> molecule, because it pushes cells to differentiate and stop dividing. Work from the Haldar lab (University of Pennsylvania) showed the opposite can happen inside a solid tumour: <strong>tumour cells make RA, and that RA helps the tumour hide from the immune system.</strong></p>
<div class="callout tip"><strong>Sources:</strong> this branch is based on the full text of two open-access papers (via PubMed Central). Figures and supplements were not available to me, so check numbers against the figures.
<ul>
  <li>Devalaraja et al., <em>Cell</em> 2020 · <a href="https://doi.org/10.1016/j.cell.2020.02.042" target="_blank" rel="noopener">doi:10.1016/j.cell.2020.02.042</a></li>
  <li>Yu et al., <em>Cancer Immunology Research</em> 2024 · <a href="https://doi.org/10.1158/2326-6066.CIR-22-1023" target="_blank" rel="noopener">doi:10.1158/2326-6066.CIR-22-1023</a></li>
</ul></div>

<h2>Background you need first</h2>
<ul>
  <li><strong>Monocytes</strong> are blood immune cells that enter tissues, including tumours, and can turn into either <strong>macrophages</strong> or <strong>dendritic cells (DCs)</strong>.</li>
  <li><strong>Tumour-associated macrophages (TAMs)</strong> are often <em>immunosuppressive</em>: they dampen T cells and support tumour growth.</li>
  <li><strong>Dendritic cells</strong> are <em>immunostimulatory</em>: they present antigen and activate T cells.</li>
  <li>The <strong>tumour microenvironment (TME)</strong> is the mix of tumour, immune, stromal and vessel cells around the cancer. It is often a barrier to immunotherapy.</li>
</ul>
<p>The question the lab asked: <em>why do monocytes in tumours mostly become TAMs rather than DCs?</em></p>

<h2>Paper 1 (2020): tumour-derived RA steers monocyte fate</h2>
<figure class="diagram" data-diagram="raldhImmune"><figcaption>Tumour cells make RA, which pushes monocytes toward TAMs and away from DCs by suppressing Irf4.</figcaption></figure>
<ol>
  <li>In <strong>three mouse sarcoma models</strong> (synovial sarcoma, UPS, fibrosarcoma), RA levels were high and <strong>tumour cells were the main RA producers</strong>. Cultured tumour cells lost RA production, and RA-negative cells regained it when put back in mice, so <strong>the TME induces it</strong>. One inducer is <strong>IL-13</strong> (largely from T cells), which raises Raldh expression in tumour cells.</li>
  <li>RA <strong>polarized monocytes toward TAMs and away from DCs</strong>.</li>
  <li>It did this by <strong>suppressing Irf4</strong>, a transcription factor that promotes DC development.</li>
  <li>Deleting <em>Raldh1</em> and <em>Raldh3</em> in tumour cells (double KO), or blocking RA signalling in the TME with an RAR inhibitor, <strong>increased stimulatory monocyte-derived cells</strong>, strengthened CD4 and CD8 T cell responses, and <strong>worked together with anti-PD-1</strong>. Branch 3 has the details.</li>
  <li>In human tumours, an <strong>RA-responsive gene signature in monocytes</strong> (an "RA response score") correlated with an immunosuppressive TME, including TGF-β and IL-10 pathways. The paper also notes that RA-producing enzymes are elevated in several human cancers, including <strong>prostate</strong>, citing earlier studies.</li>
</ol>
<div class="callout key"><strong>Take-home:</strong> RA is a <em>signal from the tumour to myeloid cells</em>. The key cause-and-effect: tumour RA → Irf4 down → fewer DCs, more TAMs → weaker T cell response.</div>

<h2>Paper 2 (2024): which RALDH, and can we drug it?</h2>
<p>Three isozymes (RALDH1, 2, 3) can make RA, so which one matters? The follow-up study focused on <strong>hepatocellular carcinoma (HCC)</strong>, the most common type of liver cancer.</p>
<ul>
  <li><strong>RALDH1</strong> was identified as the <strong>key driver of RA production in HCC</strong>: high in all HCC subtypes, with RALDH3 low and RALDH2 undetectable. HCC tumour cells (not immune cells) were the main source.</li>
  <li><strong>RALDH1-selective inhibitors</strong> (Raldh1-INH) reduced RA production by HCC cells.</li>
  <li>In <strong>multiple mouse HCC models</strong> they slowed tumour growth by <strong>reducing the number and tumour-supporting function of intratumoral macrophages</strong>, and by <strong>increasing T cell infiltration and activation</strong>.</li>
  <li>The compounds had <strong>favourable pharmacokinetics, pharmacodynamics and toxicity</strong> in mice, so they are candidate immunotherapy drugs.</li>
  <li>The chemistry came from a collaboration with the NIH National Center for Advancing Translational Sciences (NCATS).</li>
</ul>

<h2>Two ways to block the pathway</h2>
<table class="data">
  <thead><tr><th>Approach</th><th>Target</th><th>Used in</th></tr></thead>
  <tbody>
    <tr><td><strong>Stop RA being made</strong></td><td>RALDH enzymes (genetic loss or Raldh1-selective inhibitors)</td><td>Tumour cells; HCC models</td></tr>
    <tr><td><strong>Stop RA being sensed</strong></td><td>RA signalling in myeloid cells (pharmacologic block)</td><td>Sarcoma TME</td></tr>
  </tbody>
</table>

<h2>What this means for your project</h2>
<ul>
  <li>The central idea: <strong>RALDH activity in cancer cells can change the immune landscape</strong> by acting on neighbouring myeloid cells.</li>
  <li>The two papers used sarcoma and liver cancer models. I did not find a Haldar-lab RALDH paper on prostate cancer in PubMed, so applying this to prostate is likely your thesis question, not something these papers establish. Confirm the exact aim with your PI.</li>
  <li>Prostate tumours are often described as immunologically "cold" with limited response to checkpoint blockade, which is one reason a myeloid-targeting approach is of interest (general background, not from these papers).</li>
  <li>Questions to be able to answer: <em>Which RALDH do prostate tumour cells express? Does RA signalling mark their monocytes? What happens to DCs, TAMs and T cells if RALDH is blocked?</em></li>
</ul>

<div class="callout key"><strong>Key points:</strong>
<ul>
  <li>Tumour cells can produce RA via RALDH; RA acts on monocytes in the TME.</li>
  <li>RA pushes monocytes to TAMs instead of DCs by suppressing Irf4.</li>
  <li>Blocking RA production or signalling boosts T cell immunity and works with checkpoint blockade in mice.</li>
  <li>RALDH1 is the key RA-producing isozyme in HCC; selective inhibitors cut TAMs and increase T cell infiltration.</li>
</ul></div>
`,
    quiz: [],
    cards: []
  });
})();
