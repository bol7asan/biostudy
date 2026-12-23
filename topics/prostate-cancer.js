/* =========================================================
   TOPIC: Prostate Cancer
   Branches are added one at a time. Append new branch objects
   to the "branches" array below.
   ========================================================= */
registerTopic({
  id: 'prostate-cancer',
  title: 'Prostate Cancer',
  subtitle: 'From the basic anatomy of the gland to cell lines, disease progression and treatment.',
  icon: '🎗️',
  color: '#3b82f6',
  intro: `
    <p><b>How to use this topic:</b> work through the branches in order, then take each branch quiz.
    The <b>Final exam</b> mixes questions from every branch. Click any diagram to enlarge it.</p>
    <p class="muted">More branches will be added here as we build the topic.</p>`,

  branches: [
    /* =====================================================
       1. OVERVIEW
       ===================================================== */
    {
      id: 'overview',
      title: 'Overview & Epidemiology',
      summary: 'What the prostate does, how it is divided into zones, who develops prostate cancer, and how it shows up clinically.',
      cards: [
        ['What does the prostate do?', 'It adds fluid to semen (about a quarter of the volume), including PSA, citrate and zinc. It depends on androgens to develop and function.'],
        ['What is PSA, and which gene encodes it?', 'Prostate-specific antigen, a protease that thins semen. Encoded by <i>KLK3</i>.'],
        ['What is the most common type of prostate cancer?', 'Acinar adenocarcinoma, over 90% of cases. It arises from the gland-forming epithelial cells.'],
        ['Name the four zones of the prostate.', 'Peripheral zone, transition zone, central zone, and the anterior fibromuscular stroma (which has no glands).'],
        ['Which zone gives rise to most prostate cancers?', 'The <b>peripheral zone</b> (about 70% of the gland and about 70% of cancers).'],
        ['Why can a digital rectal exam (DRE) detect many cancers?', 'The peripheral zone is at the back of the gland, against the rectum, so tumors there can be felt.'],
        ['Where does BPH arise, and why does it cause urinary symptoms?', 'In the <b>transition zone</b>, which wraps around the urethra, so enlargement squeezes it.'],
        ['Is BPH a precursor of prostate cancer?', 'No. BPH is benign and not precancerous, although the two are both common in older men and often coexist.'],
        ['What are the established risk factors?', 'Older age, African ancestry, family history, and inherited variants (above all <i>BRCA2</i>; also <i>BRCA1</i>, <i>ATM</i>, <i>CHEK2</i>, <i>HOXB13</i>).'],
        ['What symptoms does early prostate cancer cause?', 'Usually none. It is typically found by a raised PSA, an abnormal DRE or MRI.'],
        ['Where does advanced prostate cancer usually spread, and what does it cause?', 'To <b>bone</b> (spine, pelvis, ribs), causing bone pain and fractures; spinal cord compression is an emergency.'],
        ['Memory tip for the zones?', '<b>P</b>eripheral = <b>P</b>alpable = most <b>P</b>rostate cancers. <b>T</b>ransition zone = <b>T</b>he BPH zone.']
      ],
      content: `
        <h3>The prostate gland</h3>
        <p>The <span class="term">prostate</span> is a male accessory sex gland about the size of a walnut (~20 g in young adults).
        It sits just below the bladder, in front of the rectum, and surrounds the first part of the urethra.</p>
        <p>Its job is to add fluid to semen. Prostatic fluid makes up roughly a quarter of ejaculate volume and contains:</p>
        <ul>
          <li><b>PSA</b> (prostate-specific antigen), a protease encoded by the gene <span class="gene">KLK3</span>. It thins semen after ejaculation.</li>
          <li><b>Citrate</b> and <b>zinc</b>, at levels much higher than in other tissues.</li>
          <li>Acid phosphatase and other enzymes.</li>
        </ul>
        <p>The gland depends on <b>androgens</b> (male hormones, mainly testosterone and its more potent form, DHT) to develop and to keep working. Prostate cancer usually keeps this dependence, which is the basis of hormone therapy.</p>

        <h3>What is prostate cancer?</h3>
        <p><b>Prostate cancer (PCa)</b> is a malignant tumor of the prostate. Over 90% of cases are <span class="term">acinar adenocarcinomas</span>: cancers of the gland-forming epithelial cells.</p>
        <p>The disease is very heterogeneous:</p>
        <ul>
          <li>Many tumors are small and slow, and may never cause harm in a man's lifetime. This is why <b>overdiagnosis</b> is a recurring concern.</li>
          <li>A smaller share are aggressive, spread (most often to <b>bone</b>), and eventually stop responding to hormone therapy. These cause most deaths.</li>
        </ul>

        <div class="stats">
          <div class="stat"><b>2nd</b><span>most common cancer diagnosed in men worldwide</span></div>
          <div class="stat"><b>~1.5 M</b><span>new cases per year worldwide (2022 estimate)</span></div>
          <div class="stat"><b>&gt;99%</b><span>5-year survival when the cancer has not spread beyond the pelvis</span></div>
          <div class="stat"><b>~1 in 3</b><span>roughly the 5-year survival once distant metastases are present</span></div>
        </div>
        <p class="muted" style="font-size:13px">Numbers are rounded and vary by country and year. Treat them as orders of magnitude.</p>

        <h3>Zones of the prostate</h3>
        <p>Pathologists divide the prostate into <b>zones</b> (McNeal's model) instead of lobes. Where a tumor starts affects how it is found and how it behaves.</p>
        <figure class="diagram" data-diagram="zones"><figcaption>Simplified cross-section of the prostate (not to scale). The peripheral zone at the back gives rise to most cancers.</figcaption></figure>
        <div class="tbl-wrap"><table class="tbl">
          <thead><tr><th>Zone</th><th>Share of gland</th><th>Share of cancers</th><th>What to remember</th></tr></thead>
          <tbody>
            <tr><td>Peripheral zone (PZ)</td><td>~70%</td><td>~70%</td><td>At the back of the gland, against the rectum. Tumors here can be felt during a digital rectal exam (DRE).</td></tr>
            <tr><td>Transition zone (TZ)</td><td>~5%</td><td>~20–25%</td><td>Wraps around the urethra. This is where <b>benign prostatic hyperplasia (BPH)</b> develops, causing urinary symptoms.</td></tr>
            <tr><td>Central zone (CZ)</td><td>~25%</td><td>~5–10%</td><td>Surrounds the ejaculatory ducts. Cancers here are uncommon but can be aggressive.</td></tr>
            <tr><td>Anterior fibromuscular stroma</td><td>—</td><td>very rare</td><td>Muscle and connective tissue with no glands.</td></tr>
          </tbody></table></div>
        <div class="callout tip"><span class="callout-title">🧠 Memory tip</span>
          <b>P</b>eripheral = <b>P</b>alpable = most <b>P</b>rostate cancers. <b>T</b>ransition zone = <b>T</b>he BPH zone.
        </div>

        <h3>BPH vs prostate cancer</h3>
        <p>These are often confused because both are common in older men and both can raise PSA.</p>
        <div class="tbl-wrap"><table class="tbl">
          <thead><tr><th></th><th>BPH</th><th>Prostate cancer</th></tr></thead>
          <tbody>
            <tr><td>Nature</td><td>Benign overgrowth of glands and stroma</td><td>Malignant, can invade and spread</td></tr>
            <tr><td>Usual zone</td><td>Transition zone</td><td>Peripheral zone</td></tr>
            <tr><td>Urinary symptoms</td><td>Common (it squeezes the urethra)</td><td>Uncommon early</td></tr>
            <tr><td>Precursor of cancer?</td><td colspan="2">No. BPH is not considered a precancerous condition, though the two often coexist.</td></tr>
          </tbody></table></div>

        <h3>Risk factors</h3>
        <div class="grid-2">
          <div class="card"><h4>Established</h4><ul>
            <li><b>Age.</b> The strongest factor. Uncommon before 50 and rises steeply after.</li>
            <li><b>Ancestry.</b> Men of African ancestry have higher incidence and about twice the death rate.</li>
            <li><b>Family history.</b> A father or brother with prostate cancer roughly doubles risk.</li>
            <li><b>Inherited gene variants.</b> Especially <span class="gene">BRCA2</span>, and also <span class="gene">BRCA1</span>, <span class="gene">ATM</span>, <span class="gene">CHEK2</span>, the <span class="gene">HOXB13</span> G84E variant, and Lynch syndrome genes.</li>
          </ul></div>
          <div class="card"><h4>Less certain</h4><ul>
            <li>Obesity: linked to more aggressive disease rather than more disease overall.</li>
            <li>Smoking: linked to higher prostate cancer mortality.</li>
            <li>Diet and chronic inflammation: suggested, but the evidence is mixed.</li>
            <li><i>Not</i> established as risk factors: vasectomy, BPH.</li>
          </ul></div>
        </div>

        <h3>Types of prostate cancer</h3>
        <ul>
          <li><b>Acinar adenocarcinoma</b> (&gt;90%). The "standard" prostate cancer. Its cells resemble the luminal (inner) layer of normal glands and usually depend on androgens.</li>
          <li><b>Ductal adenocarcinoma.</b> Less common. Tends to behave more aggressively.</li>
          <li><b>Neuroendocrine (small-cell) carcinoma.</b> Rare at diagnosis. More often appears later, after long hormone therapy, and no longer depends on androgens.</li>
          <li>Other rare types: squamous, sarcomatoid, and others.</li>
        </ul>

        <h3>How it presents</h3>
        <div class="grid-2">
          <div class="card"><h4>Early disease</h4>
            <p>Usually <b>no symptoms</b>. Most cases are found through a raised PSA blood test, an abnormal DRE, or MRI.</p></div>
          <div class="card"><h4>Advanced disease</h4><ul>
            <li>Bone pain (spine, pelvis, ribs) or fractures from bone metastases</li>
            <li>Back pain or weakness from spinal cord compression (an emergency)</li>
            <li>Urinary obstruction or blood in urine from local growth</li>
            <li>Fatigue, weight loss, anemia</li>
          </ul></div>
        </div>

        <h3>The big picture</h3>
        <p>The rest of this topic follows the disease from start to finish. It covers the normal cells of the prostate, how androgen signaling drives growth, how cancer is graded and staged, its genetics, how it becomes resistant to hormone therapy, the cell lines used to study it, and how it is treated.</p>

        <div class="callout key"><span class="callout-title">🔑 Key points</span>
          <ul>
            <li>The prostate makes part of the seminal fluid, including PSA, and depends on androgens.</li>
            <li>Over 90% of prostate cancers are acinar adenocarcinomas.</li>
            <li>About 70% arise in the peripheral zone, so DRE can detect them. BPH arises in the transition zone.</li>
            <li>Main risk factors: age, African ancestry, family history, inherited variants (BRCA2 above all).</li>
            <li>Early disease is usually silent. Spread to bone is the hallmark of advanced disease.</li>
          </ul>
        </div>`,
      quiz: [
        { type: 'mcq', q: 'Which zone of the prostate gives rise to most (~70%) prostate cancers?',
          options: ['Transition zone', 'Central zone', 'Peripheral zone', 'Anterior fibromuscular stroma'], answer: 2,
          explain: 'The peripheral zone is the largest zone and the source of about 70% of cancers.' },
        { type: 'mcq', q: 'Benign prostatic hyperplasia (BPH) usually develops in which zone?',
          options: ['Peripheral zone', 'Transition zone', 'Central zone', 'Anterior fibromuscular stroma'], answer: 1,
          explain: 'BPH arises in the transition zone, which surrounds the urethra. That is why it causes urinary symptoms.' },
        { type: 'mcq', q: 'Why can a digital rectal exam (DRE) detect many prostate cancers?',
          options: ['Cancers produce a hard capsule around the whole gland', 'Most cancers start in the peripheral zone, which lies against the rectum', 'The transition zone grows toward the rectum', 'Cancer makes the prostate shrink'], answer: 1,
          explain: 'The peripheral zone sits at the back of the gland next to the rectal wall, so tumors there can be felt.' },
        { type: 'tf', q: 'More than 90% of prostate cancers are acinar adenocarcinomas.', answer: true,
          explain: 'True. Acinar adenocarcinoma is by far the most common type.' },
        { type: 'multi', q: 'Which of the following are established risk factors for prostate cancer?',
          options: ['Older age', 'African ancestry', 'Inherited BRCA2 variant', 'Father or brother with prostate cancer', 'Vasectomy', 'Having BPH'], answer: [0, 1, 2, 3],
          explain: 'Age, ancestry, family history and inherited variants are established. Vasectomy and BPH are not established risk factors.' },
        { type: 'tf', q: 'BPH is a precancerous condition that turns into prostate cancer.', answer: false,
          explain: 'False. BPH is benign and is not considered a precursor of cancer, although both are common in older men and can coexist.' },
        { type: 'fill', q: 'PSA is a protease encoded by which gene?', answer: ['KLK3', 'KLK-3'],
          explain: 'PSA is kallikrein-3, encoded by KLK3. It is made by the prostate’s luminal epithelial cells.' },
        { type: 'mcq', q: 'A man with early, organ-confined prostate cancer most likely has…',
          options: ['Severe bone pain', 'No symptoms', 'Blood in the urine', 'Spinal cord compression'], answer: 1,
          explain: 'Early prostate cancer is usually silent. It is typically found by PSA testing, DRE or MRI.' },
        { type: 'match', q: 'Match each zone with its key feature.',
          pairs: [['Peripheral zone', 'Most cancers; felt on DRE'], ['Transition zone', 'Site of BPH'], ['Central zone', 'Surrounds the ejaculatory ducts'], ['Anterior fibromuscular stroma', 'Non-glandular tissue']],
          explain: 'PZ = most cancers. TZ = BPH. CZ = around the ejaculatory ducts. The anterior stroma has no glands.' },
        { type: 'mcq', q: 'Which organ is the most common site of prostate cancer metastasis?',
          options: ['Brain', 'Bone', 'Skin', 'Kidney'], answer: 1,
          explain: 'Bone, especially the spine, pelvis and ribs, is the classic site of prostate cancer spread.' }
      ]
    },

    /* =====================================================
       2. CELL BIOLOGY
       ===================================================== */
    {
      id: 'cell-biology',
      title: 'Prostate Cell Biology',
      summary: 'The cells that make up a prostate gland, their markers, how cancer glands differ, precursor lesions, and where cancer may start.',
      cards: [
        ['What are the two layers of the prostate gland epithelium?', 'An outer <b>basal</b> layer (on the basement membrane) and an inner <b>luminal</b> layer (facing the lumen). A few neuroendocrine cells are scattered among them.'],
        ['Luminal cells: what do they do and what are their markers?', 'They make and secrete PSA. Markers: AR, CK8, CK18, PSA, NKX3-1. AR level: high.'],
        ['Basal cells: markers and AR level?', 'p63, CK5, CK14. AR level: low.'],
        ['Neuroendocrine cells: markers and AR level?', 'Chromogranin A and synaptophysin. They are rare (under 1%) and have no AR.'],
        ['What does “CK” stand for?', 'Cytokeratin, the intermediate filament proteins of epithelial cells.'],
        ['What is the key feature that separates invasive cancer from a normal gland?', '<b>Loss of the basal cell layer.</b> Cancer glands have one cell layer (luminal-like) only.'],
        ['How do cancer glands look compared with normal ones?', 'Small, round, crowded glands invading between normal glands, with enlarged nuclei and prominent nucleoli.'],
        ['What is the classic stain pattern for invasive adenocarcinoma?', '<b>p63 negative + basal cytokeratin negative + AMACR positive.</b>'],
        ['Which stains show that a metastasis came from the prostate?', 'Prostate-lineage markers: PSA, NKX3-1 and PSMA.'],
        ['What is HGPIN, and how is it different from cancer?', 'High-grade prostatic intraepithelial neoplasia: abnormal-looking luminal cells inside existing glands. The <b>basal layer is still present</b>, so it is not invasive. It is a precursor.'],
        ['What is PIA?', 'Proliferative inflammatory atrophy: shrunken but dividing epithelium next to inflammation, proposed as an early step toward HGPIN and cancer.'],
        ['What cell does prostate cancer start from?', 'Both luminal and basal cells can be a cell of origin. Most tumors end up looking luminal (AR+, PSA+, CK8/18+).'],
        ['Memory tip for the markers?', '<b>B</b>asal = 5 and 14 + p63 ("basal at the bottom"). <b>L</b>uminal = 8 and 18 + AR + PSA ("luminal makes the liquid").']
      ],
      content: `
        <h3>How a prostate gland is built</h3>
        <p>The prostate contains roughly 30–50 small glands (<b>acini</b>) that drain into ducts and then into the urethra.
        Each gland is a tube of <b>epithelium</b> (lining cells) surrounded by <b>stroma</b> (supporting tissue).</p>
        <div class="grid-2">
          <div class="card"><h4>Epithelium: two layers</h4><ul>
            <li><b>Basal layer</b>: flat cells on the outside, resting on the basement membrane.</li>
            <li><b>Luminal layer</b>: tall column-shaped cells on the inside, facing the hollow center (lumen).</li>
            <li>A few scattered <b>neuroendocrine cells</b>.</li>
          </ul></div>
          <div class="card"><h4>Stroma</h4><ul>
            <li>Mostly <b>smooth muscle</b>, which contracts to push secretions out during ejaculation.</li>
            <li>Fibroblasts, blood vessels, nerves and immune cells.</li>
            <li>Stromal cells also have androgen receptors and send growth signals to the epithelium.</li>
          </ul></div>
        </div>
        <figure class="diagram" data-diagram="gland"><figcaption>Left: a normal gland with both layers. Right: cancer, with many small, crowded glands made of one cell layer, with large nuclei and visible nucleoli, and no basal cells.</figcaption></figure>

        <h3>The three epithelial cell types</h3>
        <div class="tbl-wrap"><table class="tbl">
          <thead><tr><th>Cell type</th><th>Where / what it does</th><th>Markers</th><th>Androgen receptor (AR)</th></tr></thead>
          <tbody>
            <tr><td>Luminal</td><td>Inner layer. Makes and secretes PSA and other seminal fluid proteins.</td>
              <td><span class="tag">CK8</span><span class="tag">CK18</span><span class="tag">AR</span><span class="tag">PSA</span><span class="tag">NKX3-1</span></td>
              <td><span class="tag pos">high</span></td></tr>
            <tr><td>Basal</td><td>Outer layer. Supports the gland and includes cells that can act like progenitors.</td>
              <td><span class="tag">CK5</span><span class="tag">CK14</span><span class="tag">p63</span></td>
              <td><span class="tag mid">low</span></td></tr>
            <tr><td>Neuroendocrine</td><td>Rare (under 1%). Releases signaling molecules that affect nearby cells.</td>
              <td><span class="tag">Chromogranin A</span><span class="tag">Synaptophysin</span></td>
              <td><span class="tag neg">absent</span></td></tr>
          </tbody></table></div>
        <p>“CK” stands for <b>cytokeratin</b>, the intermediate filament proteins of epithelial cells. Different cells use different pairs, which makes them useful markers.</p>
        <div class="callout tip"><span class="callout-title">🧠 Memory tip</span>
          <b>B</b>asal = <b>5</b> and <b>14</b> + p63 (think “basal at the <b>b</b>ottom”).<br>
          <b>L</b>uminal = <b>8</b> and <b>18</b> + AR + PSA (think “luminal makes the <b>l</b>iquid”).
        </div>

        <h3>Normal gland vs cancer</h3>
        <p>Under the microscope, prostate adenocarcinoma differs from normal tissue in a few consistent ways:</p>
        <div class="tbl-wrap"><table class="tbl">
          <thead><tr><th>Feature</th><th>Normal gland</th><th>Adenocarcinoma</th></tr></thead>
          <tbody>
            <tr><td>Cell layers</td><td>Two (basal + luminal)</td><td><b>One</b>: luminal-like cells only</td></tr>
            <tr><td>Basal cells</td><td>Present</td><td><b>Absent</b>, the key feature</td></tr>
            <tr><td>Gland shape</td><td>Large, branching, folded</td><td>Small, round, crowded, invading between normal glands</td></tr>
            <tr><td>Nuclei</td><td>Small, even</td><td>Enlarged, with prominent <b>nucleoli</b></td></tr>
            <tr><td>Phenotype</td><td>Mixed</td><td>Looks like luminal cells: AR+, PSA+, CK8/18+</td></tr>
          </tbody></table></div>

        <h3>How pathologists confirm cancer</h3>
        <p>Because a missing basal layer is so important, pathologists use <b>immunohistochemistry (IHC)</b>, antibody stains that color specific proteins, to check for it:</p>
        <ul>
          <li><b>Basal markers</b> (p63, high-molecular-weight cytokeratin / CK5/6): stain the basal layer brown in normal glands. Cancer glands show <b>no staining</b>.</li>
          <li><b>AMACR</b> (also called P504S): an enzyme that is <b>strongly increased</b> in cancer cells and weak or absent in normal glands.</li>
        </ul>
        <div class="callout key"><span class="callout-title">🔑 The classic cancer pattern</span>
          <b>p63 negative + basal cytokeratin negative + AMACR positive</b> = supports invasive adenocarcinoma.
        </div>
        <p>To show that a tumor somewhere else in the body (for example in bone or a lymph node) <b>came from the prostate</b>, pathologists stain for prostate-lineage markers such as <b>PSA</b>, <b>NKX3-1</b> and <b>PSMA</b>.</p>

        <h3>Precursor lesions</h3>
        <div class="grid-2">
          <div class="card"><h4>HGPIN</h4>
            <p><b>High-grade prostatic intraepithelial neoplasia.</b> Existing glands are lined by abnormal-looking luminal cells with big nuclei and nucleoli, much like cancer cells.</p>
            <p><b>But the basal layer is still there</b>, so the cells have not invaded. HGPIN is considered a precursor of many cancers, and it shares several early genetic changes with them.</p></div>
          <div class="card"><h4>PIA</h4>
            <p><b>Proliferative inflammatory atrophy.</b> Small areas of shrunken but actively dividing epithelium next to inflammation, often in the peripheral zone.</p>
            <p>Proposed as an early step on the path toward HGPIN and cancer, possibly through DNA damage caused by inflammation.</p></div>
        </div>
        <div class="callout warn"><span class="callout-title">⚠️ Don’t mix these up</span>
          HGPIN cells <i>look</i> malignant, but HGPIN keeps its basal layer. Invasive cancer has lost it. The basal stain answers the question.
        </div>

        <h3>Where does prostate cancer start? (cell of origin)</h3>
        <p>Because most prostate cancers look like luminal cells, it was long assumed they come from luminal cells. Experiments now show the picture is more complicated:</p>
        <ul>
          <li><b>Luminal origin.</b> In mice, certain luminal cells that survive androgen withdrawal can give rise to tumors when tumor-suppressor genes are lost.</li>
          <li><b>Basal origin.</b> Human basal cells given cancer-promoting genes can form tumors that end up looking luminal. So basal cells can produce “luminal-looking” cancers.</li>
        </ul>
        <p>The current view: <b>both cell types can be a starting point</b>. The cell of origin may influence how aggressive a tumor is and how easily it changes identity later, for example becoming neuroendocrine after hormone therapy.</p>

        <div class="callout key"><span class="callout-title">🔑 Key points</span>
          <ul>
            <li>Each gland has a basal layer (CK5/14, p63) and a luminal layer (CK8/18, AR, PSA), plus rare neuroendocrine cells (chromogranin A, synaptophysin).</li>
            <li>Cancer glands are small and crowded, with prominent nucleoli and <b>no basal cells</b>.</li>
            <li>Diagnostic stains: p63/basal cytokeratin negative, AMACR positive.</li>
            <li>HGPIN looks abnormal but keeps its basal layer, so it is a precursor, not invasive cancer.</li>
            <li>Both luminal and basal cells can be the cell of origin.</li>
          </ul>
        </div>`,
      quiz: [
        { type: 'match', q: 'Match each epithelial cell type with its markers.',
          pairs: [['Basal cell', 'p63, CK5/CK14'], ['Luminal cell', 'AR, CK8/CK18, PSA'], ['Neuroendocrine cell', 'Chromogranin A, synaptophysin']],
          explain: 'Basal = p63 and CK5/14. Luminal = AR, CK8/18 and PSA. Neuroendocrine = chromogranin A and synaptophysin.' },
        { type: 'mcq', q: 'What is the most important microscopic feature that distinguishes invasive prostate cancer from a normal gland?',
          options: ['Presence of neuroendocrine cells', 'Loss of the basal cell layer', 'A thicker stroma', 'Larger gland lumens'], answer: 1,
          explain: 'Cancer glands lack basal cells. This is why basal-cell stains are central to diagnosis.' },
        { type: 'multi', q: 'Which staining results support a diagnosis of invasive prostate adenocarcinoma?',
          options: ['AMACR positive', 'p63 negative', 'Basal cytokeratin (CK5/6) negative', 'p63 strongly positive around the glands', 'AMACR negative'], answer: [0, 1, 2],
          explain: 'Cancer = AMACR up, with basal markers (p63, basal cytokeratin) missing.' },
        { type: 'mcq', q: 'Which cell type produces PSA?',
          options: ['Basal cells', 'Luminal cells', 'Neuroendocrine cells', 'Smooth muscle cells'], answer: 1,
          explain: 'Luminal cells secrete PSA in response to androgen receptor signaling.' },
        { type: 'fill', q: 'HGPIN is not considered invasive cancer because the ______ layer is still present.', answer: ['basal', 'basal cell', 'basal cell layer', 'basal layer'],
          explain: 'In HGPIN, abnormal cells line existing glands but the basal layer remains intact (sometimes patchy).' },
        { type: 'tf', q: 'Normal prostate neuroendocrine cells express high levels of the androgen receptor.', answer: false,
          explain: 'False. Neuroendocrine cells lack AR, so they do not depend on androgens.' },
        { type: 'mcq', q: 'Prostate cancer cells most closely resemble which normal cell type?',
          options: ['Basal cells', 'Luminal cells', 'Neuroendocrine cells', 'Fibroblasts'], answer: 1,
          explain: 'Typical adenocarcinoma cells are AR+, PSA+ and CK8/18+, the luminal profile.' },
        { type: 'mcq', q: 'A pathologist wants to prove that a tumor found in bone came from the prostate. Which stain is most useful?',
          options: ['NKX3-1 or PSA', 'p63', 'Chromogranin A', 'CK5'], answer: 0,
          explain: 'NKX3-1 and PSA are prostate-lineage markers, so a positive stain points to a prostate origin.' },
        { type: 'mcq', q: 'What do current experiments suggest about the cell of origin of prostate cancer?',
          options: ['Only luminal cells can start it', 'Only basal cells can start it', 'Both luminal and basal cells can start it', 'It always starts in the stroma'], answer: 2,
          explain: 'Both luminal and basal cells can initiate tumors, which typically end up looking luminal.' },
        { type: 'order', q: 'Order these from normal to most advanced.',
          items: ['Normal gland with intact basal layer', 'HGPIN: abnormal cells, basal layer retained', 'Invasive adenocarcinoma: basal layer lost'],
          explain: 'Normal → HGPIN (precursor, basal layer present) → invasive cancer (basal layer gone).' }
      ]
    },

    /* =====================================================
       3. ANDROGEN RECEPTOR SIGNALING
       ===================================================== */
    {
      id: 'ar-signaling',
      title: 'Androgen Receptor Signaling',
      summary: 'Where androgens come from, how the androgen receptor is built and switched on, which genes it controls, and where hormone drugs act.',
      cards: [
        ['Trace the hormone chain that makes testosterone.', 'Hypothalamus releases <b>GnRH</b> → pituitary releases <b>LH</b> → Leydig cells in the testes make <b>testosterone</b>.'],
        ['How much of the body’s androgen comes from the testes vs the adrenals?', 'Testes: about 90–95%. The adrenals (driven by ACTH) add weak androgens such as DHEA.'],
        ['What converts testosterone to DHT, and why does DHT matter?', '<b>5α-reductase</b> (<i>SRD5A2</i>). DHT binds AR more tightly and for longer, so it is the most potent natural androgen.'],
        ['Where is the AR gene?', 'On the <b>X chromosome</b> (Xq12). Men have only one copy.'],
        ['Name the four domains of AR and their jobs.', '<b>NTD</b>: activates transcription (AF-1). <b>DBD</b>: zinc fingers that bind DNA (AREs). <b>Hinge</b>: nuclear localization signal. <b>LBD</b>: binds the hormone (AF-2).'],
        ['What holds AR inactive before hormone binding?', 'Heat-shock proteins (HSP90 and others) in the cytoplasm.'],
        ['List the steps of AR activation.', '1. Testosterone enters. 2. Converted to DHT. 3. DHT binds the LBD, HSPs released. 4. AR dimerizes and enters the nucleus. 5. Binds AREs (with FOXA1/HOXB13) and recruits coactivators. 6. Target genes are transcribed.'],
        ['What does a pioneer factor like FOXA1 do?', 'It opens tightly packed chromatin so AR can bind DNA.'],
        ['Name four genes AR switches on.', '<i>KLK3</i> (PSA), <i>TMPRSS2</i>, <i>NKX3-1</i>, <i>FKBP5</i>.'],
        ['Which important gene does AR switch off?', '<i>FOLH1</i>, which encodes <b>PSMA</b>. PSMA often rises when AR is blocked.'],
        ['How do GnRH agonists differ from antagonists?', 'Agonists (leuprolide, goserelin) cause an initial testosterone <b>flare</b> before levels fall. Antagonists (degarelix, relugolix) lower it quickly with no flare.'],
        ['What does abiraterone block?', '<b>CYP17A1</b>, cutting androgen synthesis in the adrenals, testes and tumor.'],
        ['Which drugs block the receptor itself, and where do they bind?', 'Bicalutamide and flutamide (1st generation) and enzalutamide, apalutamide, darolutamide (2nd generation). They act on the <b>LBD</b>.'],
        ['What is androgen deprivation therapy (ADT)?', 'Lowering testosterone, by GnRH agonists or antagonists, or by surgical removal of the testes.']
      ],
      content: `
        <h3>Why androgen signaling matters</h3>
        <p>Normal prostate cells need <b>androgens</b> to grow, survive and make PSA. Most prostate cancers keep this dependence.
        The <b>androgen receptor (AR)</b> is therefore the single most important drug target in prostate cancer, and nearly every hormone treatment works by starving or blocking it.</p>

        <h3>Where androgens come from</h3>
        <p>Androgen production is controlled by a hormone chain called the <b>hypothalamic–pituitary–gonadal axis</b>.
        The left half of the diagram below shows where each organ sits in the body. The right half shows the signals passing between them.</p>
        <figure class="diagram" data-diagram="hormoneAxis"><figcaption>The androgen axis. Left: a sagittal section of the head, with the hypothalamus and pituitary magnified in the circle, and the urogenital tract below. Right: the same organs as a signal chain. Colors match across both halves (purple = hypothalamus, pink = pituitary, yellow = adrenals, blue = testes, orange-red = prostate). The dashed blue line is negative feedback: when androgen levels are high, the hypothalamus and pituitary dial back their output.</figcaption></figure>
        <ol>
          <li>The <b>hypothalamus</b> releases <b>GnRH</b> (gonadotropin-releasing hormone) in pulses.</li>
          <li>GnRH tells the <b>pituitary</b> to release <b>LH</b> (luteinizing hormone).</li>
          <li>LH tells <b>Leydig cells</b> in the testes to make <b>testosterone</b>. The testes supply about 90–95% of circulating androgens.</li>
          <li>The <b>adrenal glands</b>, driven by ACTH, add a smaller amount of weak androgens (such as DHEA). These can be converted into stronger androgens inside tissues. A key enzyme for making androgens from cholesterol-derived precursors is <span class="gene">CYP17A1</span>.</li>
        </ol>
        <div class="grid-2">
          <div class="card"><h4>Testosterone (T)</h4><p>The main circulating androgen. Enters prostate cells from the blood.</p></div>
          <div class="card"><h4>Dihydrotestosterone (DHT)</h4><p>Made from T inside prostate cells by <b>5α-reductase</b> (mainly type 2, gene <span class="gene">SRD5A2</span>). It binds AR more tightly and for longer than T, making it the most potent natural androgen.</p></div>
        </div>

        <h3>The androgen receptor protein</h3>
        <p>AR is a <b>nuclear receptor</b>: a protein that waits for a hormone, then enters the nucleus and switches genes on or off. Facts to remember:</p>
        <ul>
          <li>The <span class="gene">AR</span> gene is on the <b>X chromosome</b> (Xq12). Men have only one copy.</li>
          <li>The protein is about <b>919 amino acids</b> long, built from 8 exons.</li>
          <li>It has four main parts (domains), each with a different job.</li>
        </ul>
        <figure class="diagram" data-diagram="arDomains"><figcaption>The four AR domains (top) and the AR-V7 variant (bottom). Red marks are mutations seen in treated tumors, covered in a later branch. For now, focus on the four domains.</figcaption></figure>
        <div class="tbl-wrap"><table class="tbl">
          <thead><tr><th>Domain</th><th>Exons</th><th>Job</th></tr></thead>
          <tbody>
            <tr><td>N-terminal domain (NTD)</td><td>1</td><td>The largest part. Contains <b>AF-1</b>, the main region that activates transcription. Has a variable-length CAG (glutamine) repeat. Shorter repeats give a more active receptor.</td></tr>
            <tr><td>DNA-binding domain (DBD)</td><td>2–3</td><td>Two <b>zinc fingers</b> that grip specific DNA sequences called <b>androgen response elements (AREs)</b>.</td></tr>
            <tr><td>Hinge</td><td>part of 4</td><td>Flexible linker containing the signal that sends AR into the nucleus.</td></tr>
            <tr><td>Ligand-binding domain (LBD)</td><td>4–8</td><td>The pocket where T or DHT binds. Contains <b>AF-2</b>, a docking surface for helper proteins. This is where most AR-blocking drugs act.</td></tr>
          </tbody></table></div>
        <div class="callout tip"><span class="callout-title">🧠 Memory tip</span>
          Read the receptor from left to right as a sentence: the <b>NTD</b> <i>activates</i>, the <b>DBD</b> <i>binds DNA</i>, the <b>hinge</b> <i>opens the door to the nucleus</i>, and the <b>LBD</b> <i>holds the hormone</i>.
        </div>

        <h3>How AR is switched on, step by step</h3>
        <figure class="diagram" data-diagram="arPathway"><figcaption>The AR pathway inside a prostate cell. Red labels show where the main drug classes act.</figcaption></figure>
        <ol>
          <li><b>Testosterone enters</b> the cell from the blood.</li>
          <li><b>5α-reductase converts it to DHT.</b></li>
          <li>Before activation, AR sits in the cytoplasm bound to <b>heat-shock proteins (HSP90 and others)</b>, which keep it inactive but ready.</li>
          <li><b>DHT binds the LBD.</b> AR changes shape and releases the heat-shock proteins.</li>
          <li>Two AR molecules pair up (<b>dimerize</b>) and move <b>into the nucleus</b>.</li>
          <li>The AR pair <b>binds AREs</b> on DNA. <b>Pioneer factors</b> such as <b>FOXA1</b> and <b>HOXB13</b> help by opening up tightly packed chromatin first.</li>
          <li>AR recruits <b>coactivators</b> (for example SRC family proteins and p300/CBP), and the target genes are <b>transcribed</b>.</li>
        </ol>

        <h3>Genes that AR turns on</h3>
        <div class="tbl-wrap"><table class="tbl">
          <thead><tr><th>Gene</th><th>Product</th><th>Why it matters</th></tr></thead>
          <tbody>
            <tr><td><span class="gene">KLK3</span></td><td>PSA</td><td>The blood test used to detect and monitor prostate cancer. PSA levels track AR activity.</td></tr>
            <tr><td><span class="gene">KLK2</span></td><td>hK2</td><td>A related protease, also used as a blood marker.</td></tr>
            <tr><td><span class="gene">TMPRSS2</span></td><td>A cell-surface protease</td><td>Its AR-controlled promoter is involved in the most common gene fusion in prostate cancer (Genetics branch).</td></tr>
            <tr><td><span class="gene">NKX3-1</span></td><td>A transcription factor</td><td>Marks prostate identity. Also acts as a tumor suppressor.</td></tr>
            <tr><td><span class="gene">FKBP5</span></td><td>An HSP90 helper protein</td><td>A very sensitive readout of AR activity in lab experiments.</td></tr>
          </tbody></table></div>
        <div class="callout info"><span class="callout-title">ℹ️ A gene AR turns <i>down</i></span>
          AR represses <span class="gene">FOLH1</span>, which encodes <b>PSMA</b> (prostate-specific membrane antigen). When AR is blocked by hormone therapy, PSMA levels often rise. This matters because PSMA is used for imaging and targeted therapy.
        </div>

        <h3>Normal prostate vs cancer</h3>
        <p>In the <b>normal</b> prostate, much of the growth signal comes indirectly. Androgens act on <b>stromal</b> cells, which release growth factors that support the epithelium, while AR in luminal cells mostly drives differentiation and secretion.
        In <b>cancer</b>, AR inside the tumor cells becomes a direct driver of cell division and survival. That is why removing androgens shrinks most prostate cancers.</p>

        <h3>Where hormone drugs act</h3>
        <div class="tbl-wrap"><table class="tbl">
          <thead><tr><th>Strategy</th><th>Drug class</th><th>Examples</th><th>How it works</th></tr></thead>
          <tbody>
            <tr><td rowspan="3">Lower androgen levels</td><td>GnRH agonists</td><td>Leuprolide, goserelin</td><td>Constant stimulation desensitizes the pituitary, so LH and testosterone fall. Causes a brief <b>testosterone “flare”</b> at the start.</td></tr>
            <tr><td>GnRH antagonists</td><td>Degarelix, relugolix</td><td>Block the GnRH receptor directly. Testosterone falls quickly with <b>no flare</b>.</td></tr>
            <tr><td>CYP17A1 inhibitor</td><td>Abiraterone</td><td>Blocks androgen synthesis in the adrenals, testes and the tumor itself. Given with prednisone.</td></tr>
            <tr><td rowspan="2">Block the receptor</td><td>1st-generation antiandrogens</td><td>Bicalutamide, flutamide</td><td>Compete with DHT at the LBD. Relatively weak.</td></tr>
            <tr><td>2nd-generation AR inhibitors</td><td>Enzalutamide, apalutamide, darolutamide</td><td>Bind the LBD more strongly and also block AR’s move into the nucleus and its binding to DNA.</td></tr>
            <tr><td>Block T → DHT</td><td>5α-reductase inhibitors</td><td>Finasteride, dutasteride</td><td>Used for <b>BPH</b>, not as cancer treatment. They also lower PSA by about half.</td></tr>
          </tbody></table></div>
        <p>Lowering testosterone by any of these methods (or by surgical removal of the testes) is called <b>androgen deprivation therapy (ADT)</b>.</p>
        <div class="callout warn"><span class="callout-title">⚠️ Looking ahead</span>
          Hormone therapy usually works well at first, but most advanced cancers eventually find ways to reactivate AR. This is <b>castration resistance</b>, covered in the Disease Progression branch. Even then the cancer is usually still AR-driven, so understanding this pathway stays important.
        </div>

        <div class="callout key"><span class="callout-title">🔑 Key points</span>
          <ul>
            <li>GnRH → LH → testosterone from the testes. The adrenals add weak androgens (via CYP17A1).</li>
            <li>5α-reductase (SRD5A2) converts T to DHT, the strongest natural androgen.</li>
            <li>AR gene on Xq12. Domains: NTD (AF-1) · DBD (zinc fingers) · hinge · LBD (hormone pocket, AF-2).</li>
            <li>Activation: DHT binds → HSPs released → dimer → nucleus → binds AREs (with FOXA1) → coactivators → genes like KLK3 (PSA), TMPRSS2, NKX3-1, FKBP5.</li>
            <li>Drugs either lower androgens (GnRH agonists/antagonists, abiraterone) or block AR (enzalutamide and related).</li>
          </ul>
        </div>`,
      quiz: [
        { type: 'order', q: 'Put the steps of androgen receptor activation in order.',
          items: ['Testosterone enters the prostate cell', '5α-reductase converts testosterone to DHT', 'DHT binds the ligand-binding domain and heat-shock proteins are released', 'AR forms a dimer and moves into the nucleus', 'AR binds androgen response elements and recruits coactivators', 'Target genes such as KLK3 (PSA) are transcribed'],
          explain: 'Hormone conversion → binding → chaperone release → dimer and nuclear entry → DNA binding → transcription.' },
        { type: 'mcq', q: 'Which enzyme converts testosterone into DHT inside prostate cells?',
          options: ['CYP17A1', 'Aromatase', '5α-reductase (SRD5A2)', 'PARP1'], answer: 2,
          explain: '5α-reductase type 2 (SRD5A2) makes DHT. Finasteride and dutasteride block it.' },
        { type: 'match', q: 'Match each AR domain with its job.',
          pairs: [['N-terminal domain (NTD)', 'Main transactivation region (AF-1)'], ['DNA-binding domain (DBD)', 'Zinc fingers that bind AREs'], ['Hinge', 'Signal for entry into the nucleus'], ['Ligand-binding domain (LBD)', 'Pocket that binds DHT']],
          explain: 'NTD activates, DBD binds DNA, hinge carries the nuclear localization signal, LBD binds the hormone.' },
        { type: 'fill', q: 'On which chromosome is the AR gene located?', answer: ['X', 'X chromosome', 'chromosome X', 'Xq12'],
          explain: 'The AR gene is at Xq12, so men carry a single copy.' },
        { type: 'multi', q: 'Which of these genes are switched ON by AR?',
          options: ['KLK3 (PSA)', 'TMPRSS2', 'NKX3-1', 'FKBP5', 'FOLH1 (PSMA)'], answer: [0, 1, 2, 3],
          explain: 'KLK3, TMPRSS2, NKX3-1 and FKBP5 are induced by AR. FOLH1 (PSMA) is repressed by AR, so it rises when AR is blocked.' },
        { type: 'mcq', q: 'Abiraterone lowers androgen levels by inhibiting…',
          options: ['5α-reductase', 'CYP17A1', 'The GnRH receptor', 'The AR ligand-binding domain'], answer: 1,
          explain: 'Abiraterone blocks CYP17A1, cutting androgen synthesis in the adrenals, testes and tumor.' },
        { type: 'tf', q: 'GnRH agonists such as leuprolide cause a brief rise in testosterone before levels fall.', answer: true,
          explain: 'True. This "flare" happens because the agonist first stimulates LH release before desensitizing the pituitary. Antagonists avoid it.' },
        { type: 'mcq', q: 'Enzalutamide, apalutamide and darolutamide act mainly on which part of AR?',
          options: ['N-terminal domain', 'DNA-binding domain', 'Hinge', 'Ligand-binding domain'], answer: 3,
          explain: 'They bind the LBD and also block AR nuclear entry and DNA binding.' },
        { type: 'mcq', q: 'Which protein acts as a pioneer factor that opens chromatin so AR can bind DNA?',
          options: ['FOXA1', 'PSA', 'HSP90', 'LH'], answer: 0,
          explain: 'FOXA1 (with HOXB13) opens compact chromatin and shapes where AR binds.' },
        { type: 'mcq', q: 'What keeps AR inactive in the cytoplasm before hormone binding?',
          options: ['Heat-shock proteins (HSP90)', 'PSA', 'Coactivators like p300', 'Androgen response elements'], answer: 0,
          explain: 'HSP90 and other chaperones hold unliganded AR in an inactive but hormone-ready state.' },
        { type: 'tf', q: 'Finasteride is a standard treatment for metastatic prostate cancer.', answer: false,
          explain: 'False. 5α-reductase inhibitors are used for BPH. They are not cancer treatments, although they lower PSA.' }
      ]
    },

    /* =====================================================
       4. DIAGNOSIS, GRADING & STAGING
       ===================================================== */
    {
      id: 'diagnosis',
      title: 'Diagnosis, Grading & Staging',
      summary: 'PSA and other tests, MRI and biopsy, Gleason patterns and grade groups, TNM staging, and risk groups.',
      cards: [
        ['What is the usual diagnostic sequence?', 'Raised PSA or abnormal DRE → MRI → targeted biopsy → grading → staging and risk group → treatment plan.'],
        ['Is PSA specific for cancer?', 'No. It is specific to the <b>prostate</b>, not to cancer. BPH, prostatitis, biopsy and catheters also raise it.'],
        ['What do 5α-reductase inhibitors do to PSA?', 'Finasteride and dutasteride lower PSA by about half, so the reading must be doubled to compare.'],
        ['What is overdiagnosis?', 'Finding slow tumors that would never have caused harm. It is the main downside of PSA screening.'],
        ['What does PI-RADS score?', 'How likely an MRI lesion is to be significant cancer, from 1 (very unlikely) to 5 (very likely).'],
        ['What is the only way to confirm and grade prostate cancer?', 'A <b>biopsy</b>.'],
        ['Why is a transperineal biopsy used?', 'It goes through the skin behind the scrotum rather than the rectum, which carries a lower infection risk.'],
        ['What is a PSMA PET scan used for?', 'Finding small spread with a tracer that binds PSMA on cancer cells. Used for staging high-risk disease and recurrence.'],
        ['What does Gleason grading look at?', 'The <b>architecture</b> (organization) of the tumor glands. Only patterns 3, 4 and 5 are used.'],
        ['How is the Gleason score calculated?', 'Most common pattern + second most common pattern. The lowest score used today is 6 (3+3).'],
        ['Give the Grade Groups.', 'GG1 = 6 (3+3) · GG2 = 3+4 · GG3 = 4+3 · GG4 = 8 · GG5 = 9 or 10.'],
        ['Why is 4+3 worse than 3+4?', 'The first number is the most common pattern. Mostly pattern 4 (4+3) is more aggressive than mostly pattern 3 (3+4).'],
        ['What do T3a and T3b mean?', 'T3a: through the prostate capsule. T3b: into the seminal vesicles. T4: other nearby organs such as bladder or rectum.'],
        ['What do M1a, M1b and M1c mean?', 'M1a: distant lymph nodes. M1b: <b>bone</b>. M1c: other organs.'],
        ['What are the three risk groups for localized disease?', 'Low (T1 to T2a, GG1, PSA under 10) · Intermediate · High (T3 or more, GG4 to GG5, or PSA over 20).']
      ],
      content: `
        <h3>How prostate cancer is found</h3>
        <p>Diagnosis usually follows a sequence: a screening or symptom trigger, imaging, a biopsy, then grading and staging.</p>
        <div class="tbl-wrap"><table class="tbl">
          <thead><tr><th>Step</th><th>What it is</th><th>What it tells you</th></tr></thead>
          <tbody>
            <tr><td>PSA blood test</td><td>Measures prostate-specific antigen in the blood</td><td>Raised PSA means "something is up with the prostate", not necessarily cancer</td></tr>
            <tr><td>DRE</td><td>Digital rectal exam: a gloved finger feels the back of the gland</td><td>Hard or uneven areas can suggest a peripheral zone tumor</td></tr>
            <tr><td>MRI</td><td>Multiparametric MRI of the prostate</td><td>Shows suspicious areas, scored with <b>PI-RADS 1 to 5</b></td></tr>
            <tr><td>Biopsy</td><td>Thin needles take tissue cores from the gland</td><td>The <b>only</b> way to confirm cancer and to grade it</td></tr>
          </tbody></table></div>

        <h3>PSA: useful but not specific</h3>
        <p>PSA is made by the prostate, so anything that irritates or enlarges the gland can raise it. It is <b>organ-specific, not cancer-specific</b>.</p>
        <div class="grid-2">
          <div class="card"><h4>Can raise PSA</h4><ul>
            <li>Prostate cancer</li>
            <li>BPH (enlarged gland)</li>
            <li>Prostatitis (inflammation or infection)</li>
            <li>Recent biopsy or catheter</li>
            <li>Recent ejaculation or prolonged cycling (small effect)</li>
          </ul></div>
          <div class="card"><h4>Can lower PSA</h4><ul>
            <li><b>5α-reductase inhibitors</b> (finasteride, dutasteride) lower PSA by about half, so the reading must be doubled to compare.</li>
            <li>After successful treatment, PSA falls to a very low level, which is why it is used for follow-up.</li>
          </ul></div>
        </div>
        <p>Because of these limits, doctors also use refinements: <b>PSA density</b> (PSA divided by gland volume), <b>percent free PSA</b>, how fast PSA is rising, and newer blood or urine tests.
        An often-quoted threshold is about 4 ng/mL, but cancer can exist below it and PSA can be high without cancer.</p>
        <div class="callout info"><span class="callout-title">ℹ️ Screening</span>
          PSA screening can find cancers early, but it also finds slow tumors that would never have caused harm (<b>overdiagnosis</b>). Screening is therefore a shared decision between a man and his doctor, with earlier discussion for higher-risk men.
        </div>

        <h3>Imaging and biopsy</h3>
        <ul>
          <li><b>MRI before biopsy</b> helps find the suspicious areas and lets the biopsy be <b>targeted</b>, so important cancers are less likely to be missed.</li>
          <li><b>PI-RADS</b> scores each lesion from 1 (very unlikely to be significant cancer) to 5 (very likely).</li>
          <li><b>Biopsy routes:</b> through the rectum (transrectal) or through the skin behind the scrotum (<b>transperineal</b>, which has a lower infection risk).</li>
          <li>Doctors usually take a systematic set of cores (about 12) plus extra cores aimed at MRI targets.</li>
          <li><b>PSMA PET scans</b> use a tracer that sticks to PSMA on cancer cells. They are much better than older scans at finding small spread, and are used for staging high-risk disease and for recurrence.</li>
        </ul>

        <h3>Gleason grading</h3>
        <p>A pathologist looks at the <b>architecture</b> of the tumor glands (how organized they are) at low magnification and assigns a <b>pattern</b>. Patterns run from 1 to 5, but in practice only <b>3, 4 and 5</b> are used.</p>
        <figure class="diagram" data-diagram="gleason"><figcaption>Gleason patterns. Pattern 3: separate, well-formed glands. Pattern 4: fused, poorly formed or sieve-like (cribriform) glands. Pattern 5: sheets, cords or single cells, sometimes with dead tissue (necrosis). More disorder means a worse outlook.</figcaption></figure>
        <div class="tbl-wrap"><table class="tbl">
          <thead><tr><th>Pattern</th><th>What the glands look like</th><th>Behavior</th></tr></thead>
          <tbody>
            <tr><td>Pattern 3</td><td>Separate, well-formed glands of varying size</td><td>Usually slow-growing</td></tr>
            <tr><td>Pattern 4</td><td>Fused glands, poorly formed glands, or sieve-like (cribriform) glands</td><td>More aggressive</td></tr>
            <tr><td>Pattern 5</td><td>No gland formation: sheets, cords or single cells, sometimes with necrosis</td><td>Most aggressive</td></tr>
          </tbody></table></div>
        <p>The <b>Gleason score</b> adds two numbers: the <b>most common</b> pattern plus the <b>second most common</b> (on a biopsy, the highest pattern present is used for the second number). The lowest score used today is <b>6 (3+3)</b>.</p>

        <h3>Grade Groups (ISUP)</h3>
        <p>Because "Gleason 6 to 10" sounds more severe than it is, a simpler 1 to 5 scale was introduced:</p>
        <div class="tbl-wrap"><table class="tbl">
          <thead><tr><th>Grade Group</th><th>Gleason score</th><th>Meaning</th></tr></thead>
          <tbody>
            <tr><td><span class="tag pos">GG 1</span></td><td>6 (3+3)</td><td>Only well-formed glands. Lowest risk, often suitable for active surveillance.</td></tr>
            <tr><td><span class="tag blue">GG 2</span></td><td>7 (3+4)</td><td>Mostly pattern 3 with a smaller part of pattern 4.</td></tr>
            <tr><td><span class="tag mid">GG 3</span></td><td>7 (4+3)</td><td>Mostly pattern 4. Clearly worse than 3+4.</td></tr>
            <tr><td><span class="tag neg">GG 4</span></td><td>8</td><td>High grade.</td></tr>
            <tr><td><span class="tag neg">GG 5</span></td><td>9 or 10</td><td>Highest grade.</td></tr>
          </tbody></table></div>
        <div class="callout tip"><span class="callout-title">🧠 Memory tip</span>
          The <b>first number counts most</b>: 3+4 (GG2) has a better outlook than 4+3 (GG3), even though both add up to 7.
        </div>

        <h3>TNM staging</h3>
        <p>Staging describes <b>how far the cancer has spread</b>: <b>T</b> for the primary tumor, <b>N</b> for lymph nodes, <b>M</b> for distant metastasis.</p>
        <div class="tbl-wrap"><table class="tbl">
          <thead><tr><th>Category</th><th>Meaning</th></tr></thead>
          <tbody>
            <tr><td>T1</td><td>Cannot be felt or seen on imaging (for example found on biopsy because of a raised PSA)</td></tr>
            <tr><td>T2</td><td>Can be felt, but still <b>inside</b> the prostate</td></tr>
            <tr><td>T3</td><td>Has grown outside the prostate: <b>T3a</b> through the capsule, <b>T3b</b> into the seminal vesicles</td></tr>
            <tr><td>T4</td><td>Invades nearby organs such as the bladder or rectum</td></tr>
            <tr><td>N1</td><td>Spread to nearby (pelvic) lymph nodes</td></tr>
            <tr><td>M1</td><td>Distant spread: <b>M1a</b> distant lymph nodes, <b>M1b</b> bone, <b>M1c</b> other organs</td></tr>
          </tbody></table></div>

        <h3>Risk groups for localized disease</h3>
        <p>Doctors combine PSA, Grade Group and T stage into risk groups to guide treatment.</p>
        <div class="tbl-wrap"><table class="tbl">
          <thead><tr><th>Risk group</th><th>Typical features</th><th>Usual approach</th></tr></thead>
          <tbody>
            <tr><td>Low</td><td>T1 to T2a, GG1, PSA under 10</td><td>Active surveillance is preferred</td></tr>
            <tr><td>Intermediate</td><td>T2b to T2c, or GG2 to GG3, or PSA 10 to 20</td><td>Surgery or radiotherapy (sometimes with a short course of hormone therapy)</td></tr>
            <tr><td>High</td><td>T3 or more, or GG4 to GG5, or PSA over 20</td><td>Radiotherapy with longer hormone therapy, or surgery as part of combined treatment</td></tr>
          </tbody></table></div>

        <div class="callout key"><span class="callout-title">🔑 Key points</span>
          <ul>
            <li>PSA is organ-specific, not cancer-specific. BPH, prostatitis and procedures raise it. 5α-reductase inhibitors halve it.</li>
            <li>MRI (PI-RADS) guides the biopsy. Only biopsy confirms and grades cancer. PSMA PET is the most sensitive scan for spread.</li>
            <li>Gleason grading is based on gland architecture (patterns 3, 4, 5). Score = most common + second pattern.</li>
            <li>Grade Groups: GG1 = 3+3, GG2 = 3+4, GG3 = 4+3, GG4 = 8, GG5 = 9 to 10.</li>
            <li>T3a = through the capsule, T3b = seminal vesicles. M1b = bone, the most common metastatic site.</li>
          </ul>
        </div>`,
      quiz: [
        { type: 'mcq', q: 'A biopsy shows Gleason 4+3=7. What is the Grade Group?',
          options: ['Grade Group 1', 'Grade Group 2', 'Grade Group 3', 'Grade Group 4'], answer: 2,
          explain: '4+3=7 is Grade Group 3. 3+4=7 is Grade Group 2. The most common pattern comes first and counts most.' },
        { type: 'match', q: 'Match each Grade Group with its Gleason score.',
          pairs: [['Grade Group 1', '6 (3+3)'], ['Grade Group 2', '7 (3+4)'], ['Grade Group 3', '7 (4+3)'], ['Grade Group 4', '8'], ['Grade Group 5', '9 or 10']],
          explain: 'GG1 = 6, GG2 = 3+4, GG3 = 4+3, GG4 = 8, GG5 = 9 or 10.' },
        { type: 'tf', q: 'PSA is specific for prostate cancer, so a raised PSA always means cancer.', answer: false,
          explain: 'False. PSA is specific to the prostate, not to cancer. BPH, prostatitis and recent procedures also raise it.' },
        { type: 'multi', q: 'Which of these can raise PSA without cancer?',
          options: ['BPH', 'Prostatitis', 'Recent biopsy or catheter', 'Treatment with finasteride'], answer: [0, 1, 2],
          explain: 'BPH, inflammation and instrumentation raise PSA. Finasteride lowers it by about half.' },
        { type: 'mcq', q: 'Gleason grading is mainly based on…',
          options: ['The size of the nuclei', 'The architecture of the glands', 'The PSA level', 'The size of the tumor'], answer: 1,
          explain: 'Gleason patterns describe how organized the glands are at low magnification.' },
        { type: 'mcq', q: 'What does the PI-RADS score describe?',
          options: ['The Gleason pattern', 'How likely an MRI lesion is to be significant cancer', 'The PSA density', 'Lymph node status'], answer: 1,
          explain: 'PI-RADS scores MRI lesions from 1 (very unlikely) to 5 (very likely significant cancer).' },
        { type: 'mcq', q: 'In TNM staging, T3b means the cancer has grown into…',
          options: ['The prostate capsule only', 'The seminal vesicles', 'The bladder', 'Pelvic lymph nodes'], answer: 1,
          explain: 'T3a = through the capsule. T3b = into the seminal vesicles. T4 = other nearby organs.' },
        { type: 'mcq', q: 'M1b disease means spread to…',
          options: ['Distant lymph nodes', 'Bone', 'Liver or lung', 'Pelvic lymph nodes'], answer: 1,
          explain: 'M1a = distant lymph nodes, M1b = bone, M1c = other organs.' },
        { type: 'fill', q: 'Which tracer-based scan, named after a prostate surface protein, is the most sensitive for finding small spread?', answer: ['PSMA PET', 'PSMA', 'PSMA-PET', 'PSMA PET scan'],
          explain: 'PSMA PET uses a tracer that binds PSMA on cancer cells and finds spread that older scans miss.' },
        { type: 'mcq', q: 'Which is the only way to confirm and grade prostate cancer?',
          options: ['PSA test', 'Digital rectal exam', 'MRI', 'Biopsy'], answer: 3,
          explain: 'Only tissue from a biopsy can confirm cancer and give a Gleason score and Grade Group.' },
        { type: 'order', q: 'Put these in the usual order of the diagnostic pathway.',
          items: ['Raised PSA or abnormal DRE', 'MRI to find suspicious areas', 'Targeted biopsy', 'Gleason score and Grade Group assigned', 'Staging and risk group decide treatment'],
          explain: 'Trigger → MRI → biopsy → grading → staging and risk group → treatment plan.' }
      ]
    }
  ]
});
