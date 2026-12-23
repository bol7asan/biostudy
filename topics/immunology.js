/* Topic: Immunology. Branch 1 content. Quiz and cards: immunology-quiz.js */
registerTopic({
  id: 'immunology',
  title: 'Immunology',
  subtitle: 'How the body tells friend from enemy, and why tumours get away with it.',
  icon: '🛡️',
  color: '#10a37f',
  intro: `
    <p><b>How to use this topic:</b> look at the diagram in each section first, then read the few lines under it.
    Every section ends with a memory hook. Open the <b>Test yourself</b> boxes before you look at the answer.</p>
    <p class="muted">Planned branches: 1 The big picture · 2 Monocytes, macrophages and dendritic cells · 3 T cells up close · 4 Cytokines · 5 Tumour immunity and checkpoints · 6 Immunotherapy (now its own topic: Cancer Immunotherapy). Branches are added on request.</p>`,
  branches: [
    {
      id: 'foundations',
      title: 'The Big Picture',
      summary: 'Five pictures that hold the whole immune system: two arms, one family tree, one fork, one handshake, one loop.',
      content: `
<div class="bigidea"><b>The whole branch in one line:</b> your body has <b>two armies</b> (fast guards, slow snipers), they all come from <b>one family tree</b>, the key decision is a <b>fork</b> in the road, T cells need a <b>three-part handshake</b>, and killing a tumour is a <b>loop</b> that must not break.</div>

<h2>Picture 1 · Two armies</h2>
<figure class="diagram" data-diagram="twoArms"><figcaption>Innate cells react in minutes to anything that looks wrong. Adaptive cells take days but hit one exact target and remember it.</figcaption></figure>
<div class="hooks">
  <div class="hook"><div class="h-top">🚨</div><div class="h-name">Innate = guards</div><div class="h-say">"Something's wrong here!" Fast, blunt, forgets.</div></div>
  <div class="hook"><div class="h-top">🎯</div><div class="h-name">Adaptive = snipers</div><div class="h-say">"That exact one, third from the left." Slow, precise, remembers.</div></div>
  <div class="hook"><div class="h-top">🌉</div><div class="h-name">DC = the bridge</div><div class="h-say">The guard who runs back and briefs the sniper.</div></div>
</div>
<div class="mnemonic"><div class="m-icon">🧠</div><div class="m-body"><b>Innate is the smoke alarm. Adaptive is the detective.</b><span class="m-sub">The alarm is instant and tells you nothing useful. The detective takes days but names the culprit, and never forgets a face.</span></div></div>
<details class="reveal"><summary>Test yourself: which arm has memory, and which cell connects the two?</summary>
<p>Adaptive has memory. The <b>dendritic cell</b> is the bridge: it is an innate cell that captures antigen and goes on to switch on adaptive T cells.</p></details>

<h2>Picture 2 · One family tree</h2>
<figure class="diagram" data-diagram="bloodTree"><figcaption>Every immune cell starts as one stem cell in bone marrow and takes one of two roads.</figcaption></figure>
<p>Only two names matter at the top: <strong>myeloid</strong> (the eaters and alarm-raisers) and <strong>lymphoid</strong> (the specialists). Everything else hangs off those two branches.</p>
<div class="mnemonic"><div class="m-icon">🧠</div><div class="m-body"><b>M for Myeloid = M for Munchers.</b><span class="m-sub">Myeloid cells eat things: neutrophils, monocytes, macrophages. Lymphoid cells are the "L"earners: T, B and NK cells.</span></div></div>
<details class="reveal"><summary>Test yourself: a monocyte belongs to which line, and what can it turn into?</summary>
<p>Myeloid. It can become a <b>macrophage</b> or a <b>monocyte-derived dendritic cell (moDC)</b>. That choice is the next picture.</p></details>

<h2>Picture 3 · The fork that decides everything</h2>
<figure class="diagram" data-diagram="monocyteFork"><figcaption>A monocyte arriving in tissue has two possible futures. In a tumour, the cancer rigs this choice.</figcaption></figure>
<p>This single fork explains a lot of tumour immunology, and it is the fork your lab's retinoic acid work is about. Same starting cell, opposite outcomes:</p>
<ul>
  <li>Go <strong>up</strong> and you get a macrophage that calms T cells down. In a tumour, that helps the cancer.</li>
  <li>Go <strong>down</strong> and you get a dendritic cell that wakes T cells up. That hurts the cancer.</li>
</ul>
<div class="mnemonic"><div class="m-icon">🧠</div><div class="m-body"><b>Macrophage = Muffles. Dendritic = Dings the bell.</b><span class="m-sub">Both start as M-O-N-O, one cell with two endings. Tumours push monocytes up the macrophage road.</span></div></div>
<details class="reveal"><summary>Test yourself: which transcription factor does a monocyte need to become a DC?</summary>
<p><b>Irf4.</b> Retinoic acid from tumour cells lowers Irf4, so fewer DCs form and more TAMs do. That is the mechanism in the <i>Cell</i> 2020 paper.</p></details>

<h2>Picture 4 · The three-part handshake</h2>
<figure class="diagram" data-diagram="threeSignals"><figcaption>Animated: the black ring moves 1 → 2 → 3. All three must arrive, or the T cell stays asleep — or switches off for good.</figcaption></figure>
<p>A T cell is deliberately hard to start, because a T cell that attacks the wrong thing causes autoimmunity. So it demands three things at once from the dendritic cell:</p>
<div class="hooks">
  <div class="hook"><div class="h-top">1️⃣</div><div class="h-name">WHO?</div><div class="h-say">Peptide on MHC fits the T cell receptor.</div></div>
  <div class="hook"><div class="h-top">2️⃣</div><div class="h-name">GO!</div><div class="h-say">Co-stimulation: CD80/86 touches CD28.</div></div>
  <div class="hook"><div class="h-top">3️⃣</div><div class="h-name">WHAT KIND?</div><div class="h-say">Cytokines decide the style of attack.</div></div>
</div>
<div class="mnemonic"><div class="m-icon">🧠</div><div class="m-body"><b>Who? Go! What kind?</b><span class="m-sub">Signal 1 without signal 2 is worse than nothing: the T cell goes permanently quiet (anergy). That is a safety catch, and it is exactly what checkpoint drugs play with.</span></div></div>

<h3>Which T cell gets the message: the 8 rule</h3>
<figure class="diagram" data-diagram="mhcRule"><figcaption>MHC class I shows what a cell is making inside. MHC class II shows what a cell ate from outside.</figcaption></figure>
<div class="mnemonic"><div class="m-icon">✖️</div><div class="m-body"><b>MHC 1 × CD8 = 8.&nbsp;&nbsp;&nbsp;MHC 2 × CD4 = 8.</b><span class="m-sub">Multiply the class by the CD number and you always get 8. You will never mix them up again.</span></div></div>
<p>One special case worth knowing: <strong>cDC1 cells</strong> can take antigen from <em>outside</em> and still put it on MHC I. That is called <strong>cross-presentation</strong>, and it is the main way a CD8 killer gets taught what a tumour looks like. Those cells need the gene <em>Batf3</em>, which is why <em>Batf3</em> knockout mice mount much weaker anti-tumour responses (the 2020 paper used them to show cDC1s were needed).</p>
<details class="reveal"><summary>Test yourself: a virus is replicating inside a muscle cell. Which MHC shows it, and which T cell responds?</summary>
<p>The virus proteins are made <i>inside</i>, so <b>MHC class I</b> displays them and a <b>CD8⁺</b> killer T cell responds. (1 × 8 = 8.)</p></details>

<h2>Picture 5 · The loop that kills a tumour</h2>
<figure class="diagram" data-diagram="cancerCycle"><figcaption>Animated: the cancer-immunity cycle. The dot has to keep going round. Break one step and the tumour survives.</figcaption></figure>
<p>Don't memorise five separate facts here. Memorise that it is a <strong>circle</strong>, and that a tumour only has to cut it <strong>once</strong>. Then ask of any tumour trick: <em>which step is it breaking?</em></p>
<table class="data">
  <thead><tr><th>Tumour trick</th><th>Step it breaks</th></tr></thead>
  <tbody>
    <tr><td>Makes retinoic acid, so monocytes become TAMs not DCs</td><td>2–3 (no one picks up or presents the antigen)</td></tr>
    <tr><td>Loses MHC class I</td><td>5 (the killer arrives but sees nothing)</td></tr>
    <tr><td>Shows PD-L1 to exhaust T cells</td><td>5 (the killer is switched off on arrival)</td></tr>
    <tr><td>Dense stroma blocks entry</td><td>4 (the killer cannot get in)</td></tr>
  </tbody>
</table>
<div class="mnemonic"><div class="m-icon">🔁</div><div class="m-body"><b>Immunotherapy is just repairing whichever step is broken.</b><span class="m-sub">Anti-PD-1 fixes step 5. Blocking RALDH fixes steps 2–3. That is why the two can be combined, and why they add up in mice.</span></div></div>

<h2>The brakes: why tumours get away with it</h2>
<p>T cells carry built-in "off switches" called <strong>checkpoints</strong>, mainly <strong>PD-1</strong> and <strong>CTLA-4</strong>. They exist so an immune response ends when the infection is over. Tumours press those switches on purpose.</p>
<div class="mnemonic"><div class="m-icon">🚗</div><div class="m-body"><b>Checkpoint inhibitors don't press the accelerator. They cut the brake cable.</b><span class="m-sub">Anti-PD-1 adds no new T cells. It stops existing ones from being shut down. So if there were no T cells there to begin with, it does nothing. This is exactly why "cold" tumours don't respond.</span></div></div>

<h2>Cytokines: only learn five</h2>
<p>There are hundreds. For your work, these five carry most of the weight:</p>
<div class="hooks">
  <div class="hook"><div class="h-top">🔥</div><div class="h-name">IFN-γ</div><div class="h-say">"Attack!" From T and NK cells. The sign a response is working.</div></div>
  <div class="hook"><div class="h-top">🧊</div><div class="h-name">IL-10 &amp; TGF-β</div><div class="h-say">"Calm down." The suppressors tumours love.</div></div>
  <div class="hook"><div class="h-top">🧴</div><div class="h-name">IL-4 &amp; IL-13</div><div class="h-say">"Go soft." Type 2. Make M2-ish macrophages — and IL-13 turns on RALDH in tumour cells.</div></div>
  <div class="hook"><div class="h-top">🌱</div><div class="h-name">GM-CSF</div><div class="h-say">The growth juice you add in a dish to make DCs and macrophages.</div></div>
  <div class="hook"><div class="h-top">💥</div><div class="h-name">TNF-α</div><div class="h-say">Classic inflammation.</div></div>
</div>
<div class="mnemonic"><div class="m-icon">🧠</div><div class="m-body"><b>Hot vs cold.</b><span class="m-sub">IFN-γ and TNF-α heat a tumour up. IL-10, TGF-β, IL-4 and IL-13 cool it down. Tumours work hard to stay cold.</span></div></div>

<div class="callout key"><strong>The five pictures, one line each:</strong>
<ul>
  <li><strong>Two armies:</strong> innate = fast and blunt; adaptive = slow, exact, remembers.</li>
  <li><strong>One tree:</strong> myeloid munchers vs lymphoid learners.</li>
  <li><strong>One fork:</strong> a monocyte becomes a muffling macrophage or a bell-ringing DC.</li>
  <li><strong>One handshake:</strong> Who? Go! What kind? — and 1×8 = 2×4 = 8.</li>
  <li><strong>One loop:</strong> the cancer-immunity cycle; a tumour only has to break it once.</li>
</ul></div>
`,
      quiz: [],
      cards: []
    }
  ]
});
