/* Prostate cancer · Branch: Drugs and what is in development. Quiz and cards are in pc-drugs-quiz.js
   Trial status was checked on 30 December 2026. Update the table in Picture 5 when results arrive. */
(function () {
  const t = TOPICS.find(x => x.id === 'prostate-cancer');
  t.branches.push({
    id: 'drugs',
    title: 'Drugs & What Is Being Developed',
    summary: 'The five ways to attack a prostate tumour, which drugs use each one, and what is in trials now.',
    content: `
<div class="bigidea"><b>The whole branch in one line:</b> almost every prostate cancer drug does one of five things to the tumour: <b>starve it, jam it, crack it, deliver poison to it, or recruit T cells against it.</b></div>

<h2>Picture 1 · Five ways to attack</h2>
<figure class="diagram" data-diagram="fiveWays"><figcaption>Meet a new drug? First ask which of these five it is.</figcaption></figure>
<table>
  <thead><tr><th>Attack</th><th>Drugs to know</th></tr></thead>
  <tbody>
    <tr><td><b>1 Starve</b></td><td>ADT, abiraterone</td></tr>
    <tr><td><b>2 Jam</b></td><td>enzalutamide, apalutamide, darolutamide</td></tr>
    <tr><td><b>3 Crack</b></td><td>olaparib, talazoparib, capivasertib</td></tr>
    <tr><td><b>4 Deliver</b></td><td>Pluvicto (<sup>177</sup>Lu-PSMA-617)</td></tr>
    <tr><td><b>5 Recruit</b></td><td>xaluritamig (still in trials)</td></tr>
  </tbody>
</table>
<p>One older tool sits outside the list. <b>Docetaxel</b> is chemotherapy: it freezes cells while they divide, tumour or not.</p>
<div class="mnemonic"><div class="m-icon">🏰</div><div class="m-body"><b>Attack the castle: Starve, Jam, Crack, Deliver, Recruit.</b><span class="m-sub">Cut its food, jam the control room, hit the cracked wall, post a bomb to its address, call in the army.</span></div></div>
<details class="reveal"><summary>Test yourself: abiraterone stops the body making androgen. Which attack is that?</summary>
<p><b>Starve.</b> AR itself is untouched. It just loses its fuel.</p></details>

<h2>Picture 2 · Jam AR, or shred it</h2>
<figure class="diagram" data-diagram="jamOrShred"><figcaption>Left: today's drugs. Right: the new idea, still in trials.</figcaption></figure>
<p>A tumour can beat a blocker by making more AR, or by changing the slot's shape. A <b>degrader</b> removes the protein, so there is less AR left to switch back on.</p>
<div class="mnemonic"><div class="m-icon">🔑</div><div class="m-body"><b>A blocker plugs the lock. A degrader removes the door.</b></div></div>
<details class="reveal"><summary>Test yourself: this degrader grips AR's hormone-binding part. Why could AR-V7 still be a problem?</summary>
<p>AR-V7 is <b>missing that part</b>, so the hook has nothing to grip.</p></details>
<details class="reveal deeper"><summary>Go deeper: new ways to starve, and first results</summary>
<ul>
  <li><b>Opevesostat</b> starves harder than abiraterone. It blocks CYP11A1, the first step in making <i>every</i> steroid. That matters when a mutant AR responds to other steroids. Patients need replacement steroids, because the body still needs some. Two phase 3 trials are running (<a href="https://doi.org/10.1080/14796694.2025.2595914" target="_blank" rel="noopener">trial designs</a>).</li>
  <li><b>BMS-986365</b> in phase 1: at the three highest doses, PSA fell by at least half in 32% of heavily treated patients, with or without AR slot mutations (<a href="https://doi.org/10.1016/j.annonc.2024.09.005" target="_blank" rel="noopener">Rathkopf 2025</a>). A phase 3 trial, rechARge, is running.</li>
</ul></details>

<h2>Picture 3 · Crack: test first, then choose</h2>
<figure class="diagram" data-diagram="weakSpots"><figcaption>Something the tumour lost becomes the reason a drug works.</figcaption></figure>
<p>These drugs are for the patients whose tumour has the matching fault, so the <b>test</b> matters as much as the drug.</p>
<p>A third idea is close to your lab's work. <b>EZH2</b> puts silencing marks on DNA's packaging and helps tumours resist AR drugs. <b>Mevrometostat</b> blocks EZH2 and is being tested <i>with</i> enzalutamide.</p>
<div class="mnemonic"><div class="m-icon">🧱</div><div class="m-body"><b>Find the crack, then push there.</b><span class="m-sub">BRCA2 → PARP. PTEN → AKT.</span></div></div>
<details class="reveal"><summary>Test yourself: why does a PARP inhibitor hurt a BRCA2-lost tumour more than a normal cell?</summary>
<p>The tumour has already lost one repair route. Blocking PARP takes away the backup. Normal cells still have BRCA2. This is <b>synthetic lethality</b>.</p></details>
<details class="reveal deeper"><summary>Go deeper: the trial numbers</summary>
<p><b>HR</b> (hazard ratio) compares risk between two groups. 0.48 means about half the risk; 1.0 means no difference.</p>
<ul>
  <li><b>Talazoparib + enzalutamide</b> (TALAPRO-3, repair-gene faults): HR 0.48 for growth on scans or death. Severe anaemia in about half of patients (<a href="https://doi.org/10.1056/NEJMoa2604126" target="_blank" rel="noopener">Agarwal 2026</a>).</li>
  <li><b>Capivasertib + abiraterone</b> (CAPItello-281, PTEN-deficient): HR 0.81, or 33.2 against 25.7 months. About 1 in 4 tumours tested had the PTEN fault (<a href="https://doi.org/10.1016/j.annonc.2025.10.004" target="_blank" rel="noopener">Fizazi 2026</a>).</li>
  <li><b>Mevrometostat + enzalutamide</b>: 14.3 against 6.2 months without growth on scans, but in a small early trial. Two phase 3 trials are testing it properly (<a href="https://doi.org/10.1080/14796694.2026.2667441" target="_blank" rel="noopener">MEVPRO protocols</a>).</li>
</ul></details>
<details class="reveal deeper"><summary>Go deeper: links to the Asangani lab</summary>
<ul>
  <li><b>BRD4:</b> the BET inhibitor JQ1 acts downstream of AR and beat direct AR blocking in mouse models of CRPC (<a href="https://doi.org/10.1038/nature13229" target="_blank" rel="noopener">Asangani 2014</a>).</li>
  <li><b>NSD2:</b> tumour-specific AR enhancers depend on it. A degrader of NSD1 and NSD2 preferentially killed AR-dependent prostate cancer models (<a href="https://doi.org/10.1038/s41588-024-01893-6" target="_blank" rel="noopener">Parolia 2024</a>).</li>
  <li><b>LCMT1:</b> losing it raises AR activity and leads to resistance to anti-androgens (<a href="https://doi.org/10.1038/s41467-023-40760-6" target="_blank" rel="noopener">Rasool 2023</a>).</li>
</ul>
<p>All three are laboratory findings. They suggest targets; they are not treatments yet.</p></details>

<h2>Picture 4 · Deliver and recruit: an address and a parcel</h2>
<p>Prostate tumours carry proteins on their surface that most healthy tissue has little of. A drug can use one as an <b>address</b>. What it brings is the <b>parcel</b>. Mix them yourself:</p>
<div class="lab" data-lab="parcel"></div>
<div class="mnemonic"><div class="m-icon">📦</div><div class="m-body"><b>Address + parcel = drug.</b><span class="m-sub">PSMA + radiation = Pluvicto. STEAP1 + T cell = xaluritamig.</span></div></div>
<details class="reveal"><summary>Test yourself: before giving Pluvicto, patients get a PSMA scan. Why?</summary>
<p>To check that the tumour <b>has the address</b>. No PSMA means nowhere to deliver.</p></details>
<details class="reveal deeper"><summary>Go deeper: why T-cell engagers may work where anti-PD-1 struggles</summary>
<p>Anti-PD-1 releases T cells that already recognise the tumour, and most prostate tumours have few. An engager holds a T cell on one side and the tumour on the other, so the T cell does not need to recognise anything itself.</p>
<p>In the first xaluritamig trial, PSA fell by at least half in 49% of patients. The main side effect was <b>cytokine release syndrome</b> (72%): fever and inflammation from many T cells switching on at once (<a href="https://doi.org/10.1158/2159-8290.CD-23-0964" target="_blank" rel="noopener">Kelly 2024</a>).</p></details>
<details class="reveal deeper"><summary>Go deeper: the immune drugs already approved</summary>
<ul>
  <li><b>Sipuleucel-T</b> is a vaccine made from the patient's own immune cells.</li>
  <li><b>Pembrolizumab</b> (anti-PD-1) is for the small group whose tumours have many mutations, such as mismatch-repair faults.</li>
</ul></details>

<h2>Picture 5 · Where things stand now</h2>
<p>A drug climbs three steps. <b>Phase 1:</b> what dose is safe? <b>Phase 2:</b> does it do anything? <b>Phase 3:</b> is it better than today's treatment?</p>
<table>
  <thead><tr><th>Drug</th><th>Attack</th><th>Status</th></tr></thead>
  <tbody>
    <tr><td><b>Capivasertib</b> + abiraterone, before resistance</td><td>Crack (AKT)</td><td>✅ Approved June 2026</td></tr>
    <tr><td><b>Pluvicto</b>, before resistance</td><td>Deliver (PSMA)</td><td>✅ Approved July 2026</td></tr>
    <tr><td><b>Talazoparib</b> + enzalutamide, before resistance</td><td>Crack (PARP)</td><td>✅ Approved October 2026</td></tr>
    <tr><td><b>Mevrometostat</b></td><td>Crack (EZH2)</td><td>🧪 Phase 3</td></tr>
    <tr><td><b>Opevesostat</b></td><td>Starve (CYP11A1)</td><td>🧪 Phase 3</td></tr>
    <tr><td><b>BMS-986365</b></td><td>Jam (AR degrader)</td><td>🧪 Phase 3</td></tr>
    <tr><td><b>Ifinatamab deruxtecan</b></td><td>Deliver (B7-H3)</td><td>🧪 Phase 3</td></tr>
    <tr><td><b>Xaluritamig</b></td><td>Recruit (STEAP1)</td><td>🧪 Phase 3</td></tr>
  </tbody>
</table>
<p class="muted">"Before resistance" means the cancer has spread but still responds to hormone therapy. Approvals are US ones. Checked 30 December 2026: I found no phase 3 results yet for the five still in trials.</p>
<p><b>The three trends:</b> give good drugs <b>earlier</b>, <b>match</b> them to a test, and <b>combine</b> them.</p>
<div class="mnemonic"><div class="m-icon">🧭</div><div class="m-body"><b>Earlier. Matched. Combined.</b></div></div>
<details class="reveal"><summary>Test yourself: a headline says a drug "delayed progression on scans". Does that mean patients live longer?</summary>
<p><b>Not necessarily.</b> Slower growth on scans is called <b>rPFS</b>. Living longer is <b>overall survival</b>. A drug can improve the first without a clear gain in the second, so check which one the headline means.</p></details>
<details class="reveal deeper"><summary>Go deeper: a real example, and new names in papers</summary>
<ul>
  <li><b>Pluvicto before chemotherapy</b> (PSMAfore): 9.3 against 5.6 months without growth on scans, but survival was similar, 24.5 against 23.1 months (<a href="https://www.fda.gov/drugs/resources-information-approved-drugs/fda-expands-pluvictos-metastatic-castration-resistant-prostate-cancer-indication" target="_blank" rel="noopener">FDA</a>).</li>
  <li><b>Pluvicto after chemotherapy</b> (VISION): survival did improve, 15.3 against 11.3 months (<a href="https://doi.org/10.1056/NEJMoa2107322" target="_blank" rel="noopener">Sartor 2021</a>).</li>
  <li><b>New names:</b> 2026 papers often say "androgen pathway modulation-sensitive" (APMS) for hormone-sensitive, and "-resistant" (APMR) for castration-resistant. Same disease stages.</li>
</ul></details>
<details class="reveal deeper"><summary>Where this came from</summary>
<p>Papers were found through PubMed and are linked where they are used. The rest:</p>
<ul>
  <li>2026 approvals: <a href="https://www.urologytimes.com/view/2026-urology-times-pipeline-report" target="_blank" rel="noopener">Urology Times</a>, <a href="https://www.curetoday.com/view/3-prostate-cancer-treatments-the-fda-approved-in-2026" target="_blank" rel="noopener">CURE</a></li>
  <li>Trials: <a href="https://clinicaltrials.gov/study/NCT06551324" target="_blank" rel="noopener">mevrometostat</a>, <a href="https://clinicaltrials.gov/study/NCT06136650" target="_blank" rel="noopener">opevesostat</a>, <a href="https://clinicaltrials.gov/study/NCT06764485" target="_blank" rel="noopener">BMS-986365</a>, <a href="https://clinicaltrials.gov/study/NCT06925737" target="_blank" rel="noopener">ifinatamab deruxtecan</a>, <a href="https://clinicaltrials.gov/study/NCT06691984" target="_blank" rel="noopener">xaluritamig</a></li>
</ul>
<p>This page is for studying, not for treatment decisions.</p></details>

<div class="callout key"><b>The five things to remember</b>
<ul>
  <li><b>Five attacks:</b> starve, jam, crack, deliver, recruit.</li>
  <li><b>Blocker or degrader:</b> one plugs AR, the other destroys it.</li>
  <li><b>Test first:</b> BRCA2 points to PARP, PTEN points to AKT.</li>
  <li><b>Address + parcel:</b> PSMA, STEAP1 or B7-H3 brings radiation, chemo or a T cell.</li>
  <li><b>Trends:</b> earlier, matched, combined.</li>
</ul></div>
`,
    quiz: [],
    cards: []
  });
})();
