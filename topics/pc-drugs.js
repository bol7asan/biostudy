/* Prostate cancer · Branch: The drug story, in the order it happened. Quiz and cards are in pc-drugs-quiz.js
   Trial status was checked on 30 December 2026. Update the table in Chapter 8 (and LABS.parcel) when results arrive. */
(function () {
  const t = TOPICS.find(x => x.id === 'prostate-cancer');
  const doi = (d, l) => `<a href="https://doi.org/${d}" target="_blank" rel="noopener">${l}</a>`;
  const chain = rows => `<dl class="chain">${rows.map(([k, l, v]) => `<div class="c-${k}"><dt>${l}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
  const race = rows => `<div class="race"><div class="r-head"><b>The tumour...</b><span></span><b>The answer</b></div>${rows.map(([y, a, b, c, open]) => `<div><div class="r-t"><div>${a}</div></div><div class="r-y">${y}</div><div class="r-a${open ? ' open' : ''}"><b>${b}</b><span>${c}</span></div></div>`).join('')}</div>`;
  t.branches.push({
    id: 'drugs',
    title: 'The Drug Story: Discovery by Discovery',
    summary: 'From 1941 to now: how the tumour escaped each drug, what that taught us, and the drug it led to.',
    content: `
<div class="bigidea"><b>The whole branch in one line:</b> most new drugs came from asking <b>how the tumour escaped the last one</b>.</div>
${race([
  ['1941', 'feeds on androgen', 'Cut the androgen', 'castration, later leuprolide'],
  ['1990s', "reshapes AR's slot", 'A better blocker is needed', 'flutamide can switch AR on', 1],
  ['2011-12', 'makes more AR, and its own androgen', 'Enzalutamide, abiraterone', 'AR was still in charge'],
  ['2014', 'drops the slot (AR-V7)', 'Still no approved drug', 'chemotherapy can still work', 1],
  ['2020', 'loses repair genes', 'Olaparib', 'chosen by a gene test'],
  ['2022', 'keeps PSMA on its surface', 'Pluvicto', 'use it as an address'],
  ['Now', 'stops needing AR at all', 'EZH2 blockers, in trials', 'pull it back to AR', 1]
])}
<p class="muted">Read down. Yellow means the answer is not finished yet.</p>
<p>The escapes are the <b>Five M's</b> from <a href="#/topic/prostate-cancer/progression">Disease Progression</a>: More, Mutant, Mini, Make, Miss. This is the same story, told from the drug side.</p>

<h2>Chapter 1 · 1941 · The cancer needs feeding</h2>
${chain([
  ['saw', 'They saw', 'Removing the testes calmed prostate cancer that had spread. Injecting androgen stirred it up.'],
  ['why', 'So they knew', 'This cancer <b>feeds on androgen</b>.'],
  ['made', 'So they made', '<b>ADT</b>. First surgery, then in the 1980s <b>leuprolide</b>, an injection that does the same job.'],
  ['but', 'But then', 'The cancer came back, even with almost no testosterone in the blood.']
])}
<details class="reveal"><summary>Test yourself: what do we call cancer that grows despite castrate testosterone?</summary>
<p><b>Castration-resistant</b> (CRPC). The rest of this story is about finding out <i>how</i> it does that.</p></details>

<h2>Chapter 2 · 1989 to 1995 · The drug that became a key</h2>
<p>The next idea was to block the receptor as well. <b>Flutamide</b> sits in AR's slot, and adding it to leuprolide helped men live longer. Then something strange happened.</p>
<figure class="diagram" data-diagram="drugAsKey"><figcaption>Same drug, two receptors. Watch the light.</figcaption></figure>
${chain([
  ['saw', 'They saw', 'In some men who were getting worse, <b>stopping</b> flutamide made PSA <b>fall</b>.'],
  ['why', 'So they knew', 'A <b>mutant AR</b> can treat the blocker as if it were androgen. Other tumours had simply made <b>more AR</b>.'],
  ['made', 'So they needed', 'A blocker that still works when there is a lot of AR.'],
  ['but', 'Meanwhile', 'The first drug shown to extend life at this stage was chemotherapy: <b>docetaxel</b>, in 2004.']
])}
<div class="mnemonic"><div class="m-icon">🗝️</div><div class="m-body"><b>Change the lock, and the plug becomes a key.</b></div></div>
<details class="reveal"><summary>Test yourself: which cell line gave the clue about the mutant AR?</summary>
<p><b>LNCaP.</b> Anti-androgens made it <i>grow</i>. In 1990 that was traced to one changed letter in AR's hormone slot, now called T878A (T877A in older papers and in the cell lines branch).</p></details>
<details class="reveal deeper"><summary>Go deeper: the evidence for chapters 1 and 2</summary>
<ul>
  <li><b>1941:</b> castration and androgen injection moved blood markers of the cancer in opposite directions (${doi('10.3322/canjclin.22.4.232', 'Huggins and Hodges, 1972 reprint')}).</li>
  <li><b>1984:</b> leuprolide worked as well as oestrogen pills, with fewer side effects overall (${doi('10.1056/NEJM198411153112004', 'trial')}).</li>
  <li><b>1989:</b> median survival 35.6 months with leuprolide plus flutamide, 28.3 with leuprolide alone (${doi('10.1056/NEJM198908173210702', 'Crawford')}).</li>
  <li><b>1990:</b> the LNCaP mutation (${doi('10.1016/s0006-291x(05)80067-1', 'Veldscholte')}). The paper numbers it 868; today's numbering is 878.</li>
  <li><b>1993:</b> PSA fell in 10 of 35 men after stopping flutamide (${doi('10.1200/JCO.1993.11.8.1566', 'Scher and Kelly')}).</li>
  <li><b>1995:</b> extra AR gene copies in 7 of 23 tumours that came back, and in none of the samples from before treatment (${doi('10.1038/ng0495-401', 'Visakorpi')}).</li>
  <li><b>2004:</b> docetaxel, 18.9 against 16.5 months (${doi('10.1056/NEJMoa040720', 'Tannock')}).</li>
</ul></details>

<h2>Chapter 3 · 2004 to 2012 · AR never left</h2>
<p>Many people called this stage "hormone-refractory", as if hormones no longer mattered. Two discoveries showed they still did.</p>
<table>
  <thead><tr><th>They found</th><th>So they made</th></tr></thead>
  <tbody>
    <tr><td><b>More AR</b> (2004). A small rise in AR was enough to beat the old blockers.</td><td><b>Enzalutamide</b> (approved 2012). It was picked because it still works when AR is high.</td></tr>
    <tr><td><b>Make androgen</b> (2008). The tumour cooks its own androgen, using the enzyme CYP17A1.</td><td><b>Abiraterone</b> (approved 2011). It blocks CYP17A1 everywhere, including in the tumour.</td></tr>
  </tbody>
</table>
<p>Both helped men live longer, even after chemotherapy. That showed AR was <b>still in charge</b>. The name changed too, to <i>castration-resistant</i>.</p>
<div class="mnemonic"><div class="m-icon">🍳</div><div class="m-body"><b>Shut the shop, and the tumour cooks at home.</b><span class="m-sub">ADT shuts the shop. Abiraterone turns off the stove.</span></div></div>
<details class="reveal"><summary>Test yourself: why was enzalutamide a real advance over flutamide?</summary>
<p>It grips AR more tightly and still blocks it when the tumour has made <b>extra AR</b>. That was the exact problem found in 2004.</p></details>
<details class="reveal deeper"><summary>Go deeper: the evidence</summary>
<ul>
  <li><b>More AR:</b> it was the only change found every time tumours became resistant in mice (${doi('10.1038/nm972', 'Chen 2004')}). The same line of work led to enzalutamide (${doi('10.1126/science.1168175', 'Tran 2009')}).</li>
  <li><b>Home cooking:</b> metastases from castrated men held <i>more</i> testosterone than untreated prostate tumours (${doi('10.1158/0008-5472.CAN-08-0249', 'Montgomery 2008')}).</li>
  <li><b>Abiraterone:</b> 14.8 against 10.9 months (${doi('10.1056/NEJMoa1014618', 'de Bono 2011')}). The molecule was older than the 2008 paper. The biology explained why it was worth testing.</li>
  <li><b>Enzalutamide:</b> 18.4 against 13.6 months (${doi('10.1056/NEJMoa1207506', 'Scher 2012')}).</li>
</ul></details>

<h2>Chapter 4 · 2009 to now · AR-V7, the escape we have not beaten</h2>
<figure class="diagram" data-diagram="noSlot"><figcaption>The AR drugs so far all depend on the slot. AR-V7 does not have one.</figcaption></figure>
${chain([
  ['saw', 'They saw', 'In 2014, men with AR-V7 in their blood tumour cells had <b>no PSA response</b> to enzalutamide or abiraterone (0%, against 53% and 68% without it).'],
  ['why', 'So they knew', 'A <b>mini AR</b> with no slot needs no androgen and gives the drug nothing to hold.'],
  ['made', 'So they tried', '<b>Galeterone</b>, tested only in men with AR-V7. It <b>failed</b>. A drug aimed at AR\'s other end, <b>masofaniten</b>, was stopped in 2024.'],
  ['but', 'So today', 'No approved drug targets AR-V7. <b>Chemotherapy</b> can still work, because it does not need AR\'s slot.']
])}
<div class="callout"><b>AR-V7 is not a mutation.</b> The gene can be normal. The cell <b>cuts and joins the RNA differently</b> (splicing), and the slot is left out. That is why it is called a <i>splice variant</i>.</div>
<div class="mnemonic"><div class="m-icon">🚗</div><div class="m-body"><b>AR-V7 is a car with no ignition slot and the engine running.</b><span class="m-sub">No key needed. Nothing to plug.</span></div></div>
<details class="reveal"><summary>Test yourself: a new drug destroys AR by gripping its slot. Will it remove AR-V7?</summary>
<p><b>No.</b> It has nothing to grip. It can still help against the other escapes, such as extra AR.</p></details>
<details class="reveal deeper"><summary>Go deeper: AR degraders, the next answer to "more AR"</summary>
<figure class="diagram" data-diagram="jamOrShred"><figcaption>A blocker plugs the lock. A degrader removes the door.</figcaption></figure>
<p><b>BMS-986365</b> grips the slot and sends the whole receptor to be destroyed. In phase 1, PSA fell by at least half in 32% of heavily treated men at the three highest doses, with or without slot mutations (${doi('10.1016/j.annonc.2024.09.005', 'Rathkopf 2025')}). Phase 3 is running.</p>
<p>Degraders that grip the <i>other</i> end, which AR-V7 still has, were shown at the AACR meeting in 2026. The results I found were from cells and animals, not patients (<a href="https://aacrjournals.org/cancerres/article/86/8_Supplement/NG10/783358/Abstract-NG10-First-in-class-dual-AR-AR-V7" target="_blank" rel="noopener">abstract</a>).</p></details>
<details class="reveal deeper"><summary>Go deeper: the evidence, and why AR-V7 is a warning and not a verdict</summary>
<ul>
  <li><b>2009:</b> AR-V7 was found, about 20 times higher in resistant cancer (${doi('10.1158/0008-5472.CAN-08-2764', 'Hu')}).</li>
  <li><b>2014:</b> the link to drug failure, in 62 men (${doi('10.1056/NEJMoa1315815', 'Antonarakis')}).</li>
  <li><b>2015:</b> with chemotherapy, PSA fell by half in 41% of men with AR-V7 and 65% without. The study was small and the gap could be chance (${doi('10.1001/jamaoncol.2015.1341', 'Antonarakis')}).</li>
  <li><b>2019:</b> galeterone's trial stopped early with 38 men. PSA fell by half in 2 of 16 on galeterone and in <b>8 of 19 on enzalutamide</b>, all with AR-V7. So a positive test does not always mean enzalutamide will fail (${doi('10.1016/j.eururo.2019.08.034', 'Taplin')}).</li>
  <li><b>2024:</b> masofaniten plus enzalutamide did no better than enzalutamide alone (<a href="https://www.onclive.com/view/essa-discontinues-phase-2-study-of-masofaniten-plus-enzalutamide-in-mcrpc" target="_blank" rel="noopener">OncLive</a>).</li>
</ul></details>

<h2>Chapter 5 · 2011 to 2026 · Reading the tumour's broken genes</h2>
<p>By 2015, labs could read all the genes of a resistant tumour. Two common faults turned into two drugs.</p>
<p><b>First fault: DNA repair.</b> About 1 in 5 resistant tumours had damage in <b>BRCA2, BRCA1 or ATM</b>. A <b>PARP inhibitor</b> takes away the backup repair, and the tumour cell dies. In the first trial, all 7 men with BRCA2 loss responded. <b>Olaparib</b> was approved in 2020 for men whose tumour has such a fault.</p>
<p><b>Second fault: PTEN.</b> PTEN is the brake on a growth signal called <b>AKT</b>. This one needed a <b>combination</b>, and the biology says why:</p>
<figure class="diagram" data-diagram="seesaw"><figcaption>In a tumour without PTEN. Press one side down and the other comes up.</figcaption></figure>
<p>This was shown in mice in 2011. Fifteen years later it became a treatment: <b>capivasertib</b> (blocks AKT) <b>with abiraterone</b> (starves AR), approved in June 2026 for tumours that lack PTEN.</p>
<div class="mnemonic"><div class="m-icon">⚖️</div><div class="m-body"><b>AR and AKT sit on a seesaw. Press both.</b><span class="m-sub">And for repair: BRCA2 lost, block PARP.</span></div></div>
<details class="reveal"><summary>Test yourself: why not give capivasertib alone?</summary>
<p>Blocking AKT alone <b>turns AR up</b>, so the tumour keeps growing on the other signal.</p></details>
<details class="reveal deeper"><summary>Go deeper: the evidence</summary>
<p><b>HR</b> (hazard ratio) compares risk between two groups. 0.5 means about half the risk; 1.0 means no difference.</p>
<ul>
  <li><b>The gene map:</b> 150 men with resistant cancer (${doi('10.1016/j.cell.2015.05.001', 'Robinson 2015')}).</li>
  <li><b>Olaparib, first trial:</b> 14 of 16 men with a repair fault responded (${doi('10.1056/NEJMoa1506859', 'Mateo 2015')}). <b>Phase 3:</b> 7.4 against 3.6 months without growth on scans, HR 0.34 (${doi('10.1056/NEJMoa1911440', 'de Bono 2020')}).</li>
  <li><b>The seesaw:</b> ${doi('10.1016/j.ccr.2011.04.008', 'Carver 2011')}.</li>
  <li><b>Capivasertib + abiraterone:</b> HR 0.81, or 33.2 against 25.7 months. About 1 in 4 tumours tested lacked PTEN (${doi('10.1016/j.annonc.2025.10.004', 'Fizazi 2026')}). A real gain, but smaller than in the mice.</li>
</ul></details>

<h2>Chapter 6 · 1987 to 2022 · Stop fighting AR, use an address</h2>
${chain([
  ['saw', 'They saw', 'In 1987, an antibody made against LNCaP cells stuck to prostate cells and to almost nothing else.'],
  ['why', 'So they knew', 'Prostate tumours carry an <b>address</b> on their surface. We now call it <b>PSMA</b>.'],
  ['made', 'So they made', '<b>Pluvicto</b> (approved 2022): a small molecule that finds PSMA and carries <b>radiation</b>. AR can escape all it likes.'],
  ['but', 'But then', 'Some tumours lose PSMA, so new drugs use other addresses, or bring a T cell instead.']
])}
<p>Mix an address and a parcel yourself:</p>
<div class="lab" data-lab="parcel"></div>
<div class="mnemonic"><div class="m-icon">📦</div><div class="m-body"><b>Address + parcel = drug.</b><span class="m-sub">PSMA + radiation = Pluvicto. STEAP1 + T cell = xaluritamig.</span></div></div>
<details class="reveal"><summary>Test yourself: could Pluvicto work in a tumour with AR-V7?</summary>
<p><b>It can.</b> It needs PSMA on the surface, not AR's slot. That is why patients get a <b>PSMA scan</b> first and not an AR test.</p></details>
<details class="reveal deeper"><summary>Go deeper: the evidence, and why bring a T cell</summary>
<ul>
  <li><b>1987:</b> <a href="https://pubmed.ncbi.nlm.nih.gov/2449118/" target="_blank" rel="noopener">Horoszewicz</a>.</li>
  <li><b>Pluvicto after chemotherapy:</b> men lived longer, 15.3 against 11.3 months (${doi('10.1056/NEJMoa2107322', 'Sartor 2021')}).</li>
  <li><b>T cells:</b> prostate tumours are "cold", with few T cells to release, so anti-PD-1 rarely works. <b>Xaluritamig</b> ties a T cell to the tumour instead. PSA fell by at least half in 49% of patients. Many (72%) had cytokine release syndrome: fever and inflammation from T cells switching on at once (${doi('10.1158/2159-8290.CD-23-0964', 'Kelly 2024')}).</li>
</ul></details>

<h2>Chapter 7 · 2013 to now · The tumour leaves AR behind</h2>
<p>Better AR drugs put more pressure on the tumour. Some tumours found a way to live without AR.</p>
${chain([
  ['saw', 'They saw', 'Some resistant tumours used a <b>cousin receptor</b> (GR) to do AR\'s job. Others <b>changed identity</b> and became neuroendocrine.'],
  ['why', 'So they knew', 'Losing <b>RB1 and TP53</b> lets a cell change identity. <b>EZH2</b>, which silences genes by marking their packaging, helps it.'],
  ['made', 'So they are testing', '<b>Mevrometostat</b> (blocks EZH2) <b>with enzalutamide</b>. In mice, blocking EZH2 brought AR back, and AR drugs worked again.'],
  ['but', 'Not known yet', 'Whether this holds in large trials. Two phase 3 trials are running.']
])}
<div class="mnemonic"><div class="m-icon">🦎</div><div class="m-body"><b>Do not only chase the costume change. Stop it.</b><span class="m-sub">EZH2 blocker to keep AR in play, enzalutamide to hit it.</span></div></div>
<details class="reveal"><summary>Test yourself: why combine the two, when enzalutamide has stopped working?</summary>
<p>The EZH2 blocker is meant to make the tumour <b>depend on AR again</b>. Enzalutamide then has something to hit.</p></details>
<details class="reveal deeper"><summary>Go deeper: the evidence</summary>
<ul>
  <li><b>GR takes over:</b> ${doi('10.1016/j.cell.2013.11.012', 'Arora 2013')}.</li>
  <li><b>Identity change is largely epigenetic:</b> the two tumour types share much of their DNA damage but differ in DNA methylation (${doi('10.1038/nm.4045', 'Beltran 2016')}).</li>
  <li><b>RB1, TP53 and EZH2:</b> mouse work (${doi('10.1126/science.aah4199', 'Ku 2017')}).</li>
  <li><b>Mevrometostat + enzalutamide:</b> 14.3 against 6.2 months without growth on scans in a small early trial (${doi('10.1080/14796694.2026.2667441', 'MEVPRO protocols')}).</li>
</ul></details>
<details class="reveal deeper"><summary>Go deeper: where the Asangani lab fits</summary>
<p>This chapter is their territory: the packaging that lets AR do its job.</p>
<ul>
  <li><b>BRD4:</b> AR needs it to switch genes on. Blocking it acts <i>below</i> AR, and beat direct AR blocking in mouse models of CRPC (${doi('10.1038/nature13229', 'Asangani 2014')}).</li>
  <li><b>NSD2:</b> AR's tumour-only enhancers depend on it. A degrader of NSD1 and NSD2 preferentially killed AR-dependent models (${doi('10.1038/s41588-024-01893-6', 'Parolia 2024')}).</li>
  <li><b>LCMT1:</b> losing it raises AR activity and brings resistance to anti-androgens (${doi('10.1038/s41467-023-40760-6', 'Rasool 2023')}).</li>
</ul>
<p>These are laboratory findings. They suggest targets; they are not treatments yet.</p></details>

<h2>Chapter 8 · 2015 to 2026 · Hit early, before it learns</h2>
<p>Most of these escapes show up <b>late</b>, after long treatment. So the newest question is about timing: what if the good drugs come first, while the cancer still obeys the hormone?</p>
<p>In 2015 adding docetaxel at the start gave 57.6 months of life instead of 44.0. Abiraterone at the start helped too, in 2017. In 2026, three later-stage ideas moved to the front:</p>
<table>
  <thead><tr><th>The tumour's trick</th><th>The answer</th><th>Status</th></tr></thead>
  <tbody>
    <tr><td>Lost PTEN</td><td><b>Capivasertib</b> + abiraterone</td><td>✅ Early use, June 2026</td></tr>
    <tr><td>Shows PSMA</td><td><b>Pluvicto</b> + an AR drug</td><td>✅ Early use, July 2026</td></tr>
    <tr><td>Lost DNA repair</td><td><b>Talazoparib</b> + enzalutamide</td><td>✅ Early use, October 2026</td></tr>
    <tr><td>Makes more AR</td><td><b>BMS-986365</b>, an AR degrader</td><td>🧪 Phase 3</td></tr>
    <tr><td>Mutant AR accepts other steroids</td><td><b>Opevesostat</b>, stops all steroid making</td><td>🧪 Phase 3</td></tr>
    <tr><td>Changes identity</td><td><b>Mevrometostat</b> + enzalutamide</td><td>🧪 Phase 3</td></tr>
    <tr><td>Shows STEAP1</td><td><b>Xaluritamig</b>, brings a T cell</td><td>🧪 Phase 3</td></tr>
    <tr><td>Shows B7-H3</td><td><b>Ifinatamab deruxtecan</b>, brings chemo</td><td>🧪 Phase 3</td></tr>
    <tr><td>AR-V7</td><td>Nothing approved</td><td>❓ Open problem</td></tr>
  </tbody>
</table>
<p class="muted">"Early use" means the cancer has spread but still responds to hormone therapy. Approvals are US ones. Checked 30 December 2026: I found no phase 3 results yet for the five in trials.</p>
<div class="mnemonic"><div class="m-icon">🧭</div><div class="m-body"><b>Earlier. Matched. Combined.</b><span class="m-sub">Earlier, before it learns. Matched to a test. Combined, to close the escape too.</span></div></div>
<details class="reveal"><summary>Test yourself: a headline says a drug "delayed progression on scans". Do patients live longer?</summary>
<p><b>Not necessarily.</b> Slower growth on scans is <b>rPFS</b>. Living longer is <b>overall survival</b>. A drug can improve the first without a clear gain in the second.</p></details>
<details class="reveal deeper"><summary>Go deeper: the evidence, and new names in papers</summary>
<ul>
  <li><b>Docetaxel early:</b> ${doi('10.1056/NEJMoa1503747', 'Sweeney 2015')}. <b>Abiraterone early:</b> HR for death 0.62 (${doi('10.1056/NEJMoa1704174', 'Fizazi 2017')}).</li>
  <li><b>Talazoparib + enzalutamide:</b> HR 0.48 for growth on scans or death. Severe anaemia in about half of patients (${doi('10.1056/NEJMoa2604126', 'Agarwal 2026')}).</li>
  <li><b>rPFS without a survival gain:</b> Pluvicto before chemotherapy gave 9.3 against 5.6 months on scans, but survival was similar, 24.5 against 23.1 (<a href="https://www.fda.gov/drugs/resources-information-approved-drugs/fda-expands-pluvictos-metastatic-castration-resistant-prostate-cancer-indication" target="_blank" rel="noopener">FDA</a>).</li>
  <li><b>Opevesostat</b> blocks CYP11A1, the first step of every steroid, so patients need replacement steroids (${doi('10.1080/14796694.2025.2595914', 'trial designs')}).</li>
  <li><b>New names:</b> 2026 papers often say "androgen pathway modulation-sensitive" (APMS) for hormone-sensitive and "-resistant" (APMR) for castration-resistant.</li>
</ul></details>
<details class="reveal deeper"><summary>Where this came from</summary>
<p>Papers were found through PubMed and are linked where they are used. The rest:</p>
<ul>
  <li>Approval dates: <a href="https://www.hematologyandoncology.net/archives/june-2023/new-drug-approvals-in-prostate-cancer-and-their-effect-on-the-treatment-landscape/" target="_blank" rel="noopener">Hematology &amp; Oncology</a>, <a href="https://www.drugs.com/history/xtandi.html" target="_blank" rel="noopener">enzalutamide</a>, <a href="https://drugs.com/history/pluvicto.html" target="_blank" rel="noopener">Pluvicto</a></li>
  <li>2026 approvals: <a href="https://www.urologytimes.com/view/2026-urology-times-pipeline-report" target="_blank" rel="noopener">Urology Times</a>, <a href="https://www.curetoday.com/view/3-prostate-cancer-treatments-the-fda-approved-in-2026" target="_blank" rel="noopener">CURE</a></li>
  <li>Trials: <a href="https://clinicaltrials.gov/study/NCT06551324" target="_blank" rel="noopener">mevrometostat</a>, <a href="https://clinicaltrials.gov/study/NCT06136650" target="_blank" rel="noopener">opevesostat</a>, <a href="https://clinicaltrials.gov/study/NCT06764485" target="_blank" rel="noopener">BMS-986365</a>, <a href="https://clinicaltrials.gov/study/NCT06925737" target="_blank" rel="noopener">ifinatamab deruxtecan</a>, <a href="https://clinicaltrials.gov/study/NCT06691984" target="_blank" rel="noopener">xaluritamig</a></li>
</ul>
<p>This page is for studying, not for treatment decisions.</p></details>

<div class="callout key"><b>The story in seven lines</b>
<ul>
  <li><b>It feeds on androgen</b>, so we cut the supply (ADT).</li>
  <li><b>It mutates AR</b> until the old blocker works like a key.</li>
  <li><b>It makes more AR and its own androgen</b>, so: enzalutamide and abiraterone.</li>
  <li><b>It drops AR's slot (AR-V7)</b>, and we still have no approved answer.</li>
  <li><b>It breaks its own genes</b>, so: PARP for BRCA2, AKT plus AR for PTEN.</li>
  <li><b>It shows an address</b>, so: Pluvicto.</li>
  <li><b>It leaves AR</b>, so we try to pull it back (EZH2), and to hit earlier.</li>
</ul></div>
`,
    quiz: [],
    cards: []
  });
})();
