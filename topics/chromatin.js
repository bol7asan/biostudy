/* Topic: Chromatin Architecture. Branch 1 content. Quiz and cards: chromatin-quiz.js */
registerTopic({
  id: 'chromatin',
  title: 'Chromatin Architecture',
  subtitle: 'How 2 metres of DNA folds into a nucleus, and how the folding decides which genes switch on.',
  icon: '🧶',
  color: '#ca8a04',
  intro: `
    <p><b>How to use this topic:</b> look at each picture first, then read the few lines under it, then open the <b>Test yourself</b> boxes. The ideas here sit under almost everything in gene regulation, including AR signalling in prostate cancer and how immune cells pick their identity.</p>
    <p class="muted">Planned branches: 1 Folding the genome · 2 Models of chromatin architecture · 3 Histone marks and the writer/reader/eraser toolkit · 4 Enhancers, super-enhancers and pioneer factors · 5 Methods: ChIP-seq, CUT&amp;RUN, ATAC-seq, Hi-C · 6 Chromatin in prostate cancer · 7 Chromatin drugs and degraders. Branches are added on request.</p>`,
  branches: [
    {
      id: 'folding',
      title: 'Folding the Genome',
      summary: 'Five pictures: the packing ladder, open vs closed, loop extrusion, reading a Hi-C map, and what happens when the walls break.',
      content: `
<div class="bigidea"><b>The whole branch in one line:</b> DNA is wound on <b>spools</b>, reeled into <b>loops</b>, and sorted into <b>rooms</b>. A gene switches on when its <b>enhancer can reach it</b> inside the same room and the chromatin there is <b>open</b>.</div>

<h2>Picture 1 · The packing ladder</h2>
<figure class="diagram" data-diagram="chromLadder"><figcaption>Each step folds the one before it. The analogy under each name is the thing to remember.</figcaption></figure>
<ul>
  <li><b>Nucleosome:</b> about 147 base pairs of DNA wrapped around eight histone proteins (two each of H2A, H2B, H3, H4). Histone tails stick out and carry chemical tags.</li>
  <li><b>Loop:</b> a stretch of DNA pulled out so that two distant points touch.</li>
  <li><b>TAD</b> (topologically associating domain): a region whose parts touch each other much more than they touch the outside. Think of it as a room.</li>
  <li><b>Compartments:</b> open, active regions (<b>A</b>) cluster with other A regions; closed, silent regions (<b>B</b>) cluster with B, often at the edge of the nucleus.</li>
  <li><b>Territories:</b> each chromosome occupies its own patch of the nucleus.</li>
</ul>
<div class="mnemonic"><div class="m-icon">🧠</div><div class="m-body"><b>Thread → spools → lassos → rooms → neighbourhoods → countries.</b><span class="m-sub">DNA, nucleosomes, loops, TADs, A/B compartments, chromosome territories. Small to big.</span></div></div>
<details class="reveal"><summary>Test yourself: which level is "a region that mostly talks to itself"?</summary>
<p>A <b>TAD</b>. Contacts inside it are frequent; contacts across its boundary are rare.</p></details>

<h2>Picture 2 · Open vs closed</h2>
<figure class="diagram" data-diagram="openClosed"><figcaption>Same DNA, different packing. Open chromatin lets transcription factors and RNA polymerase in; closed chromatin hides the DNA.</figcaption></figure>
<p>Histone tails carry tags that act like signs on a door. The names follow a code: <b>H3K27ac</b> = histone <b>H3</b>, lysine (<b>K</b>) number <b>27</b>, <b>ac</b>etylated. "me3" means three methyl groups.</p>
<table>
  <tr><th>Mark</th><th>Where you find it</th><th>Meaning</th></tr>
  <tr><td>H3K4me3</td><td>promoters</td><td>active or ready promoter</td></tr>
  <tr><td>H3K4me1</td><td>enhancers</td><td>an enhancer is here (primed)</td></tr>
  <tr><td>H3K27ac</td><td>active enhancers and promoters</td><td>switched on right now</td></tr>
  <tr><td>H3K36me3</td><td>gene bodies</td><td>the gene is being transcribed</td></tr>
  <tr><td>H3K27me3</td><td>silenced genes</td><td>Polycomb lock (written by EZH2)</td></tr>
  <tr><td>H3K9me3</td><td>heterochromatin, repeats</td><td>deep, long-term silence</td></tr>
</table>
<figure class="diagram" data-diagram="markTracks"><figcaption>A genome-browser view of one stretch of DNA. Each row is one mark; taller means more of it. The dashed line sweeps across: read down any column to see which marks sit there together.</figcaption></figure>
<div class="callout key"><strong>Read down the column:</strong>
<ul>
  <li><b>Enhancer</b> = ATAC + H3K4me1 + H3K27ac (no K4me3)</li>
  <li><b>Active promoter</b> = ATAC + H3K4me3 + H3K27ac (sharp peaks right at the TSS)</li>
  <li><b>Gene body</b> = H3K36me3, rising toward the end of the gene</li>
  <li><b>Silent gene</b> = a broad H3K27me3 blanket, no ATAC</li>
  <li><b>Repeats</b> = a broad H3K9me3 blanket</li>
</ul>Sharp peaks mark switches (promoters, enhancers). Broad blankets mark states (being read, or locked).</div>
<div class="hooks">
  <div class="hook"><div class="h-top">✍️</div><div class="h-name">Writers</div><div class="h-say">Add tags. p300/CBP add acetyl; EZH2 adds K27me3.</div></div>
  <div class="hook"><div class="h-top">👓</div><div class="h-name">Readers</div><div class="h-say">Bind tags. BRD4 (a BET protein) reads acetyl and recruits the machinery.</div></div>
  <div class="hook"><div class="h-top">🧽</div><div class="h-name">Erasers</div><div class="h-say">Remove tags. HDACs strip acetyl; demethylases strip methyl.</div></div>
  <div class="hook"><div class="h-top">🚚</div><div class="h-name">Remodelers</div><div class="h-say">Slide or evict spools. SWI/SNF uses ATP to open DNA.</div></div>
</div>
<div class="mnemonic"><div class="m-icon">🧠</div><div class="m-body"><b>Acetyl = Action. K27me3 and K9me3 = Keep quiet.</b><span class="m-sub">K4 is at the front door (me3 promoter, me1 enhancer), 27ac turns the lights on, 36 is down the hallway (gene body).</span></div></div>
<details class="reveal"><summary>Test yourself: a region has H3K4me1 and H3K27ac but no H3K4me3. What is it?</summary>
<p>An <b>active enhancer</b>. K4me1 marks enhancers, K27ac says it is on, and the lack of K4me3 says it is not a promoter.</p></details>

<h2>Picture 3 · Loop extrusion</h2>
<figure class="diagram" data-diagram="loopExtrusion"><figcaption>Watch the cycle: the cohesin ring reels DNA through itself, the loop grows, and it stops when both sides hit a CTCF site.</figcaption></figure>
<p>The leading model for how loops form: a <b>cohesin</b> ring lands on DNA and reels it through, so the loop grows. It keeps going until it bumps into <b>CTCF</b> proteins bound to DNA. CTCF's binding site has a direction, and loops stop at CTCF sites that point <b>towards each other</b>. In the first kilobase-resolution Hi-C map, more than 90% of CTCF sites at loop anchors were in this convergent orientation.</p>
<div class="hooks">
  <div class="hook"><div class="h-top">🎣</div><div class="h-name">Cohesin reels</div><div class="h-say">The motor that pulls DNA into a loop.</div></div>
  <div class="hook"><div class="h-top">🛑</div><div class="h-name">CTCF stops</div><div class="h-say">The doorstop. Only works when facing inward.</div></div>
  <div class="hook"><div class="h-top">🔀</div><div class="h-name">Flip one site</div><div class="h-say">Inverting a CTCF site can break the loop or move it.</div></div>
</div>
<div class="mnemonic"><div class="m-icon">🧠</div><div class="m-body"><b>Cohesin reels, CTCF stops. Arrows must face: ▶ ◀</b><span class="m-sub">That is why one CTCF site, flipped or deleted, can rewire which genes an enhancer reaches.</span></div></div>
<details class="reveal"><summary>Test yourself: what happens to most loops if cohesin is removed from cells?</summary>
<p>Most loops and TAD corner dots disappear, because nothing is reeling DNA. A/B compartments stay (they even get sharper), showing compartments form by a different mechanism.</p></details>

<h2>Picture 4 · Reading a Hi-C map</h2>
<figure class="diagram" data-diagram="hicMap"><figcaption>A simulated Hi-C map. The circled spot pulses on a loop. Real maps look noisier but have exactly these features.</figcaption></figure>
<p><b>Hi-C</b> freezes the 3D shape with formaldehyde, cuts the DNA, joins the ends that were touching, and sequences the joined pairs. The result is a square map: both axes are the same chromosome, and each pixel says how often two positions touched. It is symmetric, so many papers show only the top half as a triangle.</p>
<div class="mnemonic"><div class="m-icon">🧠</div><div class="m-body"><b>Squares are rooms, corner dots are lassos, the checkerboard is the neighbourhood.</b><span class="m-sub">TADs, loops, A/B compartments.</span></div></div>
<table>
  <tr><th>Question</th><th>Method</th></tr>
  <tr><td>Who is bound here? (a protein or a histone mark)</td><td>ChIP-seq, CUT&amp;RUN, CUT&amp;Tag</td></tr>
  <tr><td>Is the door open?</td><td>ATAC-seq</td></tr>
  <tr><td>Who is touching whom?</td><td>Hi-C (all contacts), HiChIP (contacts anchored at one protein)</td></tr>
  <tr><td>Does this enhancer matter?</td><td>CRISPR deletion or CRISPRi on the enhancer, then measure the gene</td></tr>
</table>
<details class="reveal"><summary>Test yourself: you see a bright dot far from the diagonal at the corner of a square. What is it?</summary>
<p>A <b>loop</b>: the two ends of that domain are held together, usually by CTCF and cohesin.</p></details>

<h2>Picture 5 · When the walls break</h2>
<figure class="diagram" data-diagram="tadHijack"><figcaption>Left: the wall keeps an enhancer with its own gene. Middle: the wall is deleted, so the enhancer reaches an oncogene. Right: extra copies of an enhancer drive AR harder.</figcaption></figure>
<p>An enhancer is like a loudspeaker: it can switch on genes far away, but mostly only inside its own room. Cancers exploit this:</p>
<ul>
  <li><b>Enhancer hijacking:</b> a deletion, inversion or translocation removes a boundary or moves a strong enhancer next to an oncogene.</li>
  <li><b>Enhancer amplification:</b> the tumour makes extra copies of an enhancer rather than (or as well as) the gene.</li>
  <li><b>Borrowed switches:</b> <i>TMPRSS2–ERG</i> puts the ERG gene under the control of the androgen-driven TMPRSS2 promoter, so AR now switches on ERG.</li>
</ul>
<div class="mnemonic"><div class="m-icon">🧠</div><div class="m-body"><b>Enhancers shout, but only inside their room. Knock down the wall and they shout at the neighbour.</b><span class="m-sub">Non-coding DNA changes can drive cancer as strongly as mutations in genes.</span></div></div>
<details class="reveal"><summary>Test yourself: a tumour has no mutation in an oncogene, but a deletion 300 kb away removes a CTCF site. How could that drive the cancer?</summary>
<p>The deleted CTCF site was a boundary. Without it, a strong enhancer in the next domain can now loop to the oncogene and switch it on.</p></details>

<h2>Why this matters for your labs</h2>
<div class="callout key"><strong>Prostate cancer (Asangani lab and the field):</strong>
<ul>
  <li><b>AR goes to new places in tumours.</b> The map of where AR binds (its <i>cistrome</i>) is extensively reprogrammed when normal prostate becomes tumour, and the pioneer factors FOXA1 and HOXB13 sit at the reprogrammed sites. Adding FOXA1 and HOXB13 to a normal prostate cell line was enough to shift AR binding toward the tumour pattern (Pomerantz et al., <i>Nat Genet</i> 2015).</li>
  <li><b>FOXA1 is altered in about 35% of prostate cancers</b>, in three structural classes. Class 3 rearrangements move a regulatory element called FOXMIND to drive FOXA1 or other oncogenes, a real example of enhancer hijacking (Parolia et al., <i>Nature</i> 2019).</li>
  <li><b>An AR enhancer about 650 kb from the gene</b> is gained in advanced disease. Editing it out lowered AR and slowed growth, and an extra copy reduced sensitivity to enzalutamide (Takeda et al., <i>Cell</i> 2018). That is panel 3 of the last picture.</li>
  <li><b>Readers as drug targets:</b> BRD4 binds AR, and the BET inhibitor JQ1 pulled BRD4 off AR target genes (including TMPRSS2–ERG). In CRPC xenografts it worked better than direct AR blockade (Asangani et al., <i>Nature</i> 2014, Irfan Asangani as first author).</li>
</ul>
<strong>Immunology (Haldar lab):</strong> whether a monocyte becomes a macrophage or a dendritic cell is an identity choice, and identity choices are written in enhancers and open chromatin. Signals such as retinoic acid act through transcription factors that open some enhancers and close others.</div>

<div class="callout key"><strong>The five pictures, one line each:</strong>
<ul>
  <li><strong>Ladder:</strong> thread, spools, lassos, rooms, neighbourhoods, countries.</li>
  <li><strong>Open vs closed:</strong> acetyl = action; K27me3 and K9me3 = keep quiet. Writers, readers, erasers, remodelers.</li>
  <li><strong>Loop extrusion:</strong> cohesin reels, CTCF stops, arrows face each other.</li>
  <li><strong>Hi-C:</strong> squares are rooms, corner dots are loops, checkerboard is compartments.</li>
  <li><strong>Walls break:</strong> hijacking, enhancer amplification and borrowed promoters drive cancer.</li>
</ul></div>
`,
      quiz: [],
      cards: []
    }
  ]
});
