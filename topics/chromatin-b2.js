/* Chromatin Architecture · Branch 2: Models of Chromatin Architecture (content). Quiz and cards: chromatin-b2-quiz.js */
(function () {
  const t = TOPICS.find(x => x.id === 'chromatin');
  t.branches.push({
    id: 'models',
    title: 'Models of Chromatin Architecture',
    summary: 'The competing ideas for how chromatin folds at each scale, which ones survived the evidence, and the two-force consensus.',
    content: `
<div class="bigidea"><b>The whole branch in one line:</b> the genome is shaped by <b>two forces</b>. A motor <b>pulls loops</b> (cohesin stopped by CTCF), and stickiness <b>sorts like with like</b> (A with A, B with B). Every model in this branch explains one scale of that picture.</div>

<h2>Picture 1 · A map of the models</h2>
<figure class="diagram" data-diagram="modelMap"><figcaption>Each column is one scale, small to big. Each pill is a model. The bottom row is the current consensus: one active force, one passive force.</figcaption></figure>
<p>A "model" here is a proposed explanation that makes predictions you can test, usually with Hi-C, microscopy or computer simulations of polymers. Some models were overturned, some are still argued over, and two are now the backbone of the field.</p>
<div class="mnemonic"><div class="m-icon">🧠</div><div class="m-body"><b>Fibre is messy, loops are pulled, compartments are sorted, chromosomes keep to their own rooms.</b><span class="m-sub">One phrase per column, small to big.</span></div></div>

<h2>Picture 2 · The fibre: tidy in a tube, messy in a cell</h2>
<figure class="diagram" data-diagram="fiberModels"><figcaption>Left and middle: the two classic 30 nm fibre models. Right: what imaging of real nuclei shows, an irregular chain packed into jiggling clutches.</figcaption></figure>
<ul>
  <li><b>Solenoid (one-start):</b> consecutive nucleosomes wind around a single helix, like a spring.</li>
  <li><b>Zig-zag (two-start):</b> consecutive nucleosomes alternate between two stacks, with the linker DNA crossing between them.</li>
  <li><b>Polymer melt / irregular fibre:</b> in cells, regular 30 nm fibres are rare. ChromEMT, an electron-microscopy method that stains DNA inside intact nuclei, showed chromatin as a <b>disordered 5–24 nm chain</b> packed at different densities (Ou et al., <i>Science</i> 2017). Super-resolution imaging sees nucleosomes in small groups called <b>clutches</b>.</li>
</ul>
<div class="hooks">
  <div class="hook"><div class="h-top">🧪</div><div class="h-name">Test-tube fibre</div><div class="h-say">Purified nucleosome arrays in low salt can form neat 30 nm fibres.</div></div>
  <div class="hook"><div class="h-top">🍝</div><div class="h-name">Cell reality</div><div class="h-say">A crowded, irregular chain. Think a bowl of tangled noodles, not a coiled telephone cord.</div></div>
</div>
<div class="mnemonic"><div class="m-icon">🧠</div><div class="m-body"><b>Neat in a tube, noodles in a nucleus.</b><span class="m-sub">The 30 nm fibre is a real structure, just not the main one in living interphase cells.</span></div></div>
<details class="reveal"><summary>Test yourself: what is the difference between one-start and two-start?</summary>
<p>One-start (solenoid): nucleosome 1 sits next to nucleosome 2 along a single helix. Two-start (zig-zag): nucleosome 1 stacks on 3, and 2 stacks on 4, so the chain zig-zags between two columns.</p></details>

<h2>Picture 3 · Loops: pulled by a motor</h2>
<p>Branch 1 animated the <b>loop extrusion</b> model: an ATP-using ring (cohesin in interphase, condensin in mitosis; both are <b>SMC complexes</b>) reels DNA into a growing loop until it stalls at <b>convergent CTCF</b> sites. It is the leading model for TADs and corner-dot loops.</p>
<p>A second family of ideas, <b>transcription-driven</b> models, says that RNA polymerase II, DNA supercoiling and coactivators such as Mediator also help start, hold or tune local loops between enhancers and promoters. These are thought to work alongside extrusion rather than replace it.</p>
<div class="mnemonic"><div class="m-icon">🧠</div><div class="m-body"><b>Cohesin by day, condensin at division.</b><span class="m-sub">Same family of motors: cohesin makes interphase loops, condensin compacts mitotic chromosomes.</span></div></div>

<h2>Picture 4 · Compartments: sorted, not pulled</h2>
<figure class="diagram" data-diagram="compartModels"><figcaption>Three ways chromatin could sort itself without a motor. They overlap; most researchers think more than one is at work.</figcaption></figure>
<table>
  <tr><th>Model</th><th>The idea in one line</th><th>Example players</th></tr>
  <tr><td><b>Liquid–liquid phase separation (LLPS)</b></td><td>Weak, many-point contacts between floppy protein regions (IDRs) and RNA make liquid droplets, like oil in vinegar</td><td>HP1α in heterochromatin; BRD4 and Mediator at super-enhancers</td></tr>
  <tr><td><b>Polymer–polymer phase separation (PPPS)</b></td><td>Proteins that bind two places at once cross-link the chromatin itself, so it collapses into domains without a free droplet</td><td>Polycomb, HP1 acting as bridges</td></tr>
  <tr><td><b>Block copolymer</b></td><td>Treat the chromosome as alternating A and B blocks; like attracts like, so A and B separate</td><td>histone marks define the blocks</td></tr>
  <tr><td><b>Strings and binders switch (SBS)</b></td><td>A physics model: floating binders stick to matching sites on the chain and bridge them, giving loops, domains and compartments</td><td>Polycomb, HP1, transcription factors</td></tr>
</table>
<p>The coactivators BRD4 and MED1 form liquid-like puncta at super-enhancers, and their disordered regions form droplets in a tube (Sabari et al., <i>Science</i> 2018). Whether these are true liquid droplets inside cells is still debated: other mechanisms can make similar-looking puncta.</p>
<div class="hooks">
  <div class="hook"><div class="h-top">💧</div><div class="h-name">LLPS = oil in vinegar</div><div class="h-say">Proteins and RNA demix into a droplet.</div></div>
  <div class="hook"><div class="h-top">🧷</div><div class="h-name">PPPS = safety pins</div><div class="h-say">Bridges pin the chromatin to itself.</div></div>
  <div class="hook"><div class="h-top">🧲</div><div class="h-name">Block copolymer = magnets</div><div class="h-say">A sticks to A, B sticks to B.</div></div>
</div>
<div class="mnemonic"><div class="m-icon">🧠</div><div class="m-body"><b>Droplets, pins and magnets.</b><span class="m-sub">LLPS, bridging (PPPS and SBS), block copolymer. All three sort chromatin by state, none needs a motor.</span></div></div>
<details class="reveal"><summary>Test yourself: how is PPPS different from LLPS?</summary>
<p>In LLPS, proteins (and RNA) form a liquid droplet that chromatin sits in. In PPPS, the proteins act as bridges on the chromatin itself, so the chromatin collapses; you do not need a free-standing droplet.</p></details>

<h2>Picture 5 · The whole chromosome: crumpled, not knotted</h2>
<figure class="diagram" data-diagram="globules"><figcaption>Left: a fractal-like fold where colours (positions along the DNA) stay in neat patches. Middle: a tangled fold where they mix. Right: the measurement that tells them apart.</figcaption></figure>
<p>The first Hi-C paper (Lieberman-Aiden et al., <i>Science</i> 2009) found that contact probability falls with distance roughly as <b>P(s) ∝ s<sup>−1</sup></b> over about 0.5–7 Mb. That fits a <b>fractal (crumpled) globule</b>: a dense, knot-free fold where any region can unfold and refold without untangling its neighbours. An <b>equilibrium globule</b> (a long chain left to tangle) predicts a steeper s<sup>−1.5</sup>.</p>
<p>The same paper also found the A/B compartments. Later work showed loop extrusion and other models can also give similar slopes, so the fractal globule is best seen as a useful idea about a knot-free, accessible genome rather than the final word.</p>
<div class="mnemonic"><div class="m-icon">🧠</div><div class="m-body"><b>Crumpled paper, not cooked spaghetti.</b><span class="m-sub">Crumple a sheet and you can still pull out one corner. Pull one strand of spaghetti and the whole bowl comes with it.</span></div></div>
<details class="reveal"><summary>Test yourself: Hi-C shows P(s) falling with slope −1. Which globule does that support?</summary>
<p>The <b>fractal globule</b>. An equilibrium globule predicts a steeper slope of about −1.5.</p></details>

<h2>Picture 6 · The nucleus and the mitotic chromosome</h2>
<figure class="diagram" data-diagram="nucleusModels"><figcaption>Left: four chromosomes keep to their own territories, with channels between them holding speckles, and silent regions stuck to the nuclear edge. Right: in mitosis, loops radiate from a central axis.</figcaption></figure>
<ul>
  <li><b>Chromosome territories and the interchromatin compartment:</b> each chromosome occupies its own patch. Channels between them hold nuclear bodies such as <b>speckles</b> (rich in splicing factors, near active genes).</li>
  <li><b>Lamina-associated domains (LADs):</b> large, mostly silent, B-type regions tethered to the nuclear lamina at the edge of the nucleus.</li>
  <li><b>Scaffold / radial loop model (mitosis):</b> loops anchored to a central axis. Hi-C during chromosome condensation showed nested loops (~80 kb inside ~400 kb) emanating from a helical "spiral staircase" condensin scaffold (Gibcus et al., <i>Science</i> 2018).</li>
</ul>
<div class="mnemonic"><div class="m-icon">🧠</div><div class="m-body"><b>Countries, roads and the border wall.</b><span class="m-sub">Territories are countries, channels are roads with speckle cities, LADs line the border (the lamina).</span></div></div>

<h2>Picture 7 · The consensus: two forces, tested by one experiment</h2>
<figure class="diagram" data-diagram="dualForces"><figcaption>Simulated Hi-C before and after cohesin is removed. This is the experiment that split the two forces apart.</figcaption></figure>
<p><b>Think of a rope with two kinds of magnet on it.</b> A hand (cohesin) keeps pulling up loops of rope, and pegs (CTCF) tell it where to stop. The magnets (A and B) try to snap to their own kind the whole time, but the hand keeps dragging them apart. Take the hand away and see what the magnets do.</p>
<div class="lab" data-lab="cohesin"></div>
<p>When cohesin is degraded in human cells, <b>all loop domains vanish</b>, but compartments and histone marks stay (Rao et al., <i>Cell</i> 2017). In mouse liver lacking the cohesin loader Nipbl, TADs vanish while compartments are <b>preserved and even reinforced</b> (Schwarzer et al., <i>Nature</i> 2017). So:</p>
<ul>
  <li><b>Active loop extrusion</b> (cohesin + CTCF) makes insulation, TADs and targeted loops.</li>
  <li><b>Passive compartmentalization</b> (phase separation, bridging, like-with-like) sorts chromatin by state into A/B compartments, LADs and nuclear bodies.</li>
  <li>The two <b>compete</b>: extrusion constantly mixes things up, which blurs compartments. Take the motor away and sorting gets stronger.</li>
</ul>
<div class="hooks">
  <div class="hook"><div class="h-top">⚙️</div><div class="h-name">Motor makes rooms</div><div class="h-say">Extrusion: TADs, loops, insulation.</div></div>
  <div class="hook"><div class="h-top">🧲</div><div class="h-name">Magnetism makes neighbourhoods</div><div class="h-say">Sorting: A/B compartments, LADs, bodies.</div></div>
  <div class="hook"><div class="h-top">🥊</div><div class="h-name">They compete</div><div class="h-say">Remove the motor, the magnets win more.</div></div>
</div>
<div class="mnemonic"><div class="m-icon">🧠</div><div class="m-body"><b>Pull and sort.</b><span class="m-sub">Cohesin pulls loops; chromatin state sorts compartments. Remove cohesin: loops gone, sorting sharper.</span></div></div>
<details class="reveal"><summary>Test yourself: after cohesin loss, super-enhancers start clustering together across the genome. Which force is that?</summary>
<p>Compartmentalization (sorting like with like). With the motor gone, active regions such as super-enhancers find each other more easily; Rao et al. 2017 saw hundreds of new super-enhancer links after cohesin loss.</p></details>

<div class="callout key"><strong>Where each model stands today:</strong>
<table>
  <tr><th>Model</th><th>Status</th></tr>
  <tr><td>30 nm solenoid / zig-zag</td><td>real in a tube; rare in interphase cells</td></tr>
  <tr><td>Polymer melt / clutches</td><td>supported by in-cell imaging</td></tr>
  <tr><td>Loop extrusion</td><td>leading model for TADs and loops</td></tr>
  <tr><td>Transcription-driven loops</td><td>contributes locally; details debated</td></tr>
  <tr><td>LLPS</td><td>popular, but in-cell evidence debated</td></tr>
  <tr><td>Bridging / block copolymer / SBS</td><td>good fits to compartments in simulations</td></tr>
  <tr><td>Fractal globule</td><td>useful idea; no longer the whole story</td></tr>
  <tr><td>Territories, LADs, mitotic scaffold</td><td>well supported</td></tr>
</table></div>

<div class="callout key"><strong>Why this matters for your labs:</strong> BRD4 and Mediator condensates sit at super-enhancers, and BRD4 is the target of the BET inhibitors in the Asangani 2014 paper from Branch 1. One open question is whether drugs like BET inhibitors work partly by dissolving these condensates at AR-driven super-enhancers.</div>
`,
    quiz: [],
    cards: []
  });
})();
