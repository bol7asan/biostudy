'use strict';
/* =========================================================
   Glossary: one entry per term. Used by hover definitions, search and the concept map.
   [term, other spellings, plain definition, options]
   options.only : topic ids where the word has this meaning (for everyday words such as "loss")
   options.map  : false keeps a term off the concept map
   ========================================================= */
const GLOSSARY = [
  /* prostate cancer */
  ['AR', ['androgen receptor'], 'Androgen receptor. A protein that testosterone and DHT switch on. It then binds DNA and turns on the genes prostate cells grow on.'],
  ['DHT', ['dihydrotestosterone'], 'Dihydrotestosterone. A stronger form of testosterone, made inside the prostate. It is the main switch for AR there.'],
  ['PSA', ['prostate-specific antigen'], 'Prostate-specific antigen. A protein made by prostate cells and measured in blood. AR switches its gene (KLK3) on, so PSA also reports on AR activity.'],
  ['PSMA', [], 'A protein on the surface of most prostate cancer cells. Used as a target for scans and for drugs.'],
  ['Gleason score', ['Gleason'], 'A score for how abnormal prostate tissue looks under the microscope. Higher means the glands have lost more of their shape.'],
  ['ADT', ['androgen deprivation therapy'], 'Androgen deprivation therapy. Treatment that cuts testosterone, so AR loses its fuel.'],
  ['CRPC', ['castration-resistant prostate cancer'], 'Castration-resistant prostate cancer. The cancer grows again even though testosterone is very low. AR is often still active.'],
  ['NEPC', ['neuroendocrine prostate cancer'], 'Neuroendocrine prostate cancer. An aggressive form that has changed identity and usually no longer depends on AR.'],
  ['AR-V7', [], 'A shortened form of AR with no hormone-binding part. It stays on without testosterone, and drugs that act on the missing part cannot block it.'],
  ['enzalutamide', [], 'A drug that blocks AR directly, by sitting where the hormone would bind.'],
  ['abiraterone', [], 'A drug that blocks CYP17A1, so the body and the tumour make less androgen.', { map: false }],
  ['PARP inhibitor', ['PARP inhibitors'], 'A drug that blocks PARP, a DNA repair protein. Tumours that have already lost another repair route, such as BRCA2, cannot cope.', { map: false }],
  ['degrader', ['degraders', 'PROTAC'], 'A drug that tags a protein for the cell\'s own shredder (the proteasome), so the protein is destroyed and not just blocked.', { map: false }],
  ['STEAP1', [], 'A protein on the surface of most prostate tumours. Used as an address for new drugs.', { map: false }],
  ['B7-H3', [], 'A protein on the surface of many cancers, including prostate. Used as an address for new drugs.', { map: false }],
  ['T-cell engager', ['T-cell engagers'], 'A drug with two ends: one holds a T cell, the other holds a tumour cell.', { map: false }],
  ['rPFS', [], 'Radiographic progression-free survival: how long patients live without the cancer growing on scans.', { map: false }],
  ['TMPRSS2–ERG', ['TMPRSS2-ERG', 'TMPRSS2:ERG'], 'A gene fusion found in about half of prostate cancers. It puts ERG under the control of a switch that AR turns on.'],
  ['FOXA1', [], 'A pioneer factor: it opens tightly packed DNA so that AR can reach its sites.'],
  ['HOXB13', [], 'A transcription factor that marks prostate identity and works with AR. The inherited G84E variant raises prostate cancer risk.'],
  ['NKX3-1', ['NKX3.1'], 'A gene that keeps prostate cells mature. It is often lost early in prostate cancer.'],
  ['PTEN', [], 'A tumour suppressor that holds back the PI3K growth pathway. Losing it takes that brake off.'],
  ['TP53', ['p53'], 'A tumour suppressor that stops or kills cells with damaged DNA.'],
  ['RB1', [], 'A tumour suppressor that keeps cells from entering division. Losing it together with TP53 is linked to NEPC.'],
  ['BRCA2', [], 'A gene needed to repair broken DNA accurately. Tumours without it can be sensitive to PARP inhibitors.'],
  ['LNCaP', [], 'A prostate cancer cell line that has AR and responds to androgen. A standard model for hormone-sensitive disease.'],
  ['VCaP', [], 'A prostate cancer cell line with extra AR and the TMPRSS2–ERG fusion.'],
  ['PC-3', ['PC3'], 'A prostate cancer cell line without working AR. Useful as an AR-negative comparison.'],
  ['xenograft', ['xenografts'], 'Human tumour cells or tissue grown in a mouse, usually one without a working immune system.'],
  ['organoid', ['organoids'], 'A tiny 3D version of a tissue grown in a dish. It keeps more of the original structure than a flat cell layer.'],
  /* chromatin */
  ['chromatin', [], 'DNA wrapped around histone proteins. How tightly it is packed helps decide which genes can be used.'],
  ['nucleosome', ['nucleosomes'], 'About 147 letters of DNA wrapped around eight histone proteins. The basic bead on the chromatin string.'],
  ['BRD4', [], 'A BET protein that reads acetyl tags on histones and helps switch on nearby genes. BET inhibitors such as JQ1 knock it off chromatin.'],
  ['BET inhibitor', ['BET inhibitors', 'BET inhibition', 'JQ1'], 'A drug, such as JQ1, that stops BRD4 and its relatives from holding on to acetylated chromatin.'],
  ['EZH2', [], 'The enzyme in the PRC2 complex that writes H3K27me3, a tag that silences genes.'],
  ['H3K27ac', [], 'An acetyl tag on histone H3. It marks active enhancers and promoters.'],
  ['H3K27me3', [], 'A methyl tag on histone H3, written by EZH2. It marks genes that Polycomb has silenced.'],
  ['CBP', ['p300', 'p300/CBP'], 'CBP and p300 are paired enzymes that write acetyl tags such as H3K27ac. They help switch enhancers on.'],
  ['enhancer', ['enhancers'], 'A stretch of DNA that boosts a gene, often from far away. The two meet when the DNA folds.'],
  ['super-enhancer', ['super-enhancers'], 'A dense cluster of enhancers that drives genes central to a cell\'s identity.'],
  ['Hi-C', [], 'A method that measures which pieces of the genome touch each other. The result is a square heat map.'],
  ['TAD', ['TADs', 'topologically associating domain'], 'Topologically associating domain. A stretch of DNA that mostly touches itself, like a room. It shows up as a square on a Hi-C map.'],
  ['CTCF', [], 'A protein that sits on DNA and acts as a stop sign for cohesin. It sets the edges of loops and TADs.'],
  ['cohesin', [], 'A ring-shaped motor that pulls DNA into loops until CTCF stops it.'],
  ['loop extrusion', [], 'The model in which cohesin reels DNA through its ring, so a loop keeps growing until it hits CTCF.'],
  ['compartment', ['compartments', 'A/B compartments'], 'Large-scale sorting of the genome: active regions (A) gather with A, and silent regions (B) gather with B.', { only: ['chromatin'] }],
  ['ChIP-seq', [], 'A method that shows where on the genome a protein or histone mark sits.'],
  /* immunology and immunotherapy */
  ['antigen', ['antigens'], 'Anything a T cell receptor or an antibody can recognise. For T cells, usually a short piece of protein shown on MHC.'],
  ['MHC', ['MHC I', 'MHC II', 'MHC class I', 'MHC class II'], 'The display stand on cells that holds up protein pieces for T cells. MHC I shows to CD8 T cells, MHC II to CD4 T cells.'],
  ['dendritic cell', ['dendritic cells', 'DC', 'DCs'], 'An immune cell that picks up antigen, carries it to the lymph node and teaches T cells what to look for.'],
  ['macrophage', ['macrophages'], 'A tissue immune cell that eats debris and microbes. In tumours it can be pushed into helping the cancer.'],
  ['TAM', ['TAMs', 'tumour-associated macrophage', 'tumour-associated macrophages'], 'Tumour-associated macrophage. A macrophage living in a tumour. Many of them hold back T cells.'],
  ['monocyte', ['monocytes'], 'A blood cell that enters tissue and becomes a macrophage or a dendritic-like cell, depending on the signals it meets.'],
  ['CD8 T cell', ['CD8 T cells', 'CD8⁺ T cells', 'CD8+ T cells', 'CD8'], 'The killer T cell. It destroys cells that show its antigen on MHC I.'],
  ['CD4 T cell', ['CD4 T cells', 'CD4⁺ T cells', 'CD4+ T cells', 'CD4'], 'The helper T cell. It reads antigen on MHC II and directs other immune cells.'],
  ['PD-1', [], 'A brake on T cells. When PD-L1 presses it, the T cell slows down or stops.'],
  ['PD-L1', [], 'The protein that presses the PD-1 brake. Found on tumour cells and on myeloid cells.'],
  ['CTLA-4', [], 'An early T cell brake. It competes with CD28 for the "go" signal in the lymph node.'],
  ['checkpoint', ['checkpoints', 'checkpoint inhibitor', 'checkpoint inhibitors'], 'A natural brake on immune cells, such as PD-1 or CTLA-4. Checkpoint inhibitors are antibodies that release it.', { only: ['immunology', 'immunotherapy', 'raldh', 'prostate-cancer'] }],
  ['CAR-T', [], 'T cells given an antibody-like receptor in the lab, so they attack a chosen surface protein without needing MHC.'],
  ['TIL', ['TILs'], 'Tumour-infiltrating lymphocyte. T cells found inside a tumour, which can be grown in the lab and given back.'],
  ['IFN-γ', [], 'Interferon gamma. A T cell and NK cell signal that boosts antigen display. It also makes tumours put up PD-L1.'],
  ['IL-10', [], 'A signal that calms immune responses.'],
  ['IL-13', [], 'A type 2 immune signal, related to IL-4. In some tumours it pushes monocytes towards becoming suppressive macrophages.'],
  ['IL-4', [], 'A type 2 immune signal, related to IL-13. It helps steer myeloid cells and CD4 T cells.'],
  ['TGF-β', [], 'A signal that dampens T cells, supports Tregs and encourages scar-like tissue around tumours.'],
  ['GM-CSF', [], 'A growth signal for myeloid cells. It helps monocytes turn into dendritic-like cells.'],
  ['IRF4', ['Irf4'], 'A transcription factor that helps some immune cells mature. In monocytes it favours a dendritic-like path.'],
  ['BATF3', ['Batf3'], 'A transcription factor needed for cDC1, the dendritic cells best at priming CD8 T cells against tumours.'],
  /* RALDH */
  ['retinoic acid', ['RA'], 'The active form of vitamin A. It enters the nucleus and switches genes on or off through RAR.'],
  ['RALDH', ['RALDHs', 'ALDH1A'], 'The enzymes (RALDH1, 2 and 3) that carry out the last step in making retinoic acid.'],
  ['RAR', ['RARs'], 'Retinoic acid receptor. A protein in the nucleus that retinoic acid binds to control genes.'],
  /* bench */
  ['CRISPR', [], 'A tool that uses a guide RNA to bring a cutting enzyme to one chosen place in the genome.'],
  ['IHC', ['immunohistochemistry'], 'Immunohistochemistry. Antibodies stain a protein in a slice of tissue, so you see which cells have it and where.'],
  ['flow cytometry', [], 'A method that measures labelled markers on thousands of single cells as they pass a laser.'],
  ['replicate', ['replicates', 'biological replicate', 'biological replicates'], 'A repeat of the measurement. Biological replicates use separate samples; technical replicates measure the same sample again.', { only: ['wetlab', 'raldh', 'prostate-cancer', 'ml'] }],
  /* machine learning */
  ['loss', [], 'One number that says how wrong the model\'s guesses are. Training tries to make it smaller.', { only: ['ml'], map: false }],
  ['gradient', [], 'For every weight, which way makes the loss go up, and how steeply. Training steps the other way.', { only: ['ml'], map: false }],
  ['learning rate', [], 'The size of each training step. Too small crawls, too big overshoots.'],
  ['overfitting', [], 'When a model memorises its training examples and does worse on new ones.'],
  ['data leakage', [], 'When information from the test data slips into training, so the score looks better than it really is.'],
  ['regularisation', [], 'Ways to stop a model from memorising, such as weight decay or dropout.'],
  ['cross-entropy', [], 'A loss for predicting classes. It punishes confident wrong answers hardest.'],
  ['backpropagation', ['backprop'], 'How a network works out its gradients: the chain rule, applied layer by layer.'],
  ['AUROC', [], 'A score for how well a model ranks positives above negatives across all cut-offs. 0.5 is guessing, 1 is perfect.'],
  ['AUPRC', [], 'A score that combines precision and recall across all cut-offs. More honest than AUROC when positives are rare.'],
  ['precision', [], 'Of everything the model flagged, the share that was really positive.', { only: ['ml'], map: false }],
  ['recall', [], 'Of everything that was really positive, the share the model caught.', { only: ['ml'], map: false }]
].map(([term, alt, def, o]) => {
  const src = [term, ...alt].sort((a, b) => b.length - a.length).map(w => {
    const e = w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return /^[a-z][a-z]/.test(w) ? `[${w[0].toUpperCase()}${w[0]}]${e.slice(1)}` : e;      // ordinary words may start a sentence
  }).join('|');
  return { term, names: [term, ...alt], def, only: null, map: true, ...o, src };
});
