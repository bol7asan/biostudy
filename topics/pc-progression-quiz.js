/* Prostate cancer · Disease Progression: quiz and flashcards */
(function () {
  const t = TOPICS.find(x => x.id === 'prostate-cancer');
  const b = t.branches.find(x => x.id === 'progression');
  b.quiz = [
    { type: 'mcq', q: 'What does "castration-resistant" mean?',
      options: ['The tumour no longer uses AR', 'The tumour progresses despite castrate-level testosterone', 'The tumour cannot spread', 'The patient has had surgery'], answer: 1,
      explain: 'CRPC means progression at castrate testosterone. The tumour usually still depends on AR.' },
    { type: 'order', q: 'Put these stages in order.',
      items: ['Localized prostate cancer', 'Biochemical recurrence', 'Metastatic hormone-sensitive', 'Castration-resistant', 'Neuroendocrine / AR-indifferent'],
      explain: 'Local → rising PSA after treatment → metastatic and still hormone-sensitive → resistant → AR-indifferent.' },
    { type: 'mcq', q: 'Which phrase sums up the three phases?',
      options: ['Grow, shrink, vanish', 'Obeys, resists, ignores', 'Mutate, divide, die', 'Seed, soil, sprout'], answer: 1,
      explain: 'Obeys the hormone, resists the drug while using AR, finally ignores AR altogether.' },
    { type: 'mcq', q: 'What is the most common site of prostate cancer metastasis?',
      options: ['Brain', 'Bone', 'Skin', 'Kidney'], answer: 1,
      explain: 'Bone, especially spine and pelvis, usually as dense (osteoblastic) lesions.' },
    { type: 'tf', q: 'PSA is a good measure of tumour size in neuroendocrine prostate cancer.', answer: false,
      explain: 'PSA depends on AR activity. NEPC tumours can grow while PSA stays low.' },
    { type: 'multi', q: 'Select the routes that keep AR signalling on in CRPC.',
      options: ['AR amplification', 'AR splice variant AR-V7', 'Intratumoral androgen synthesis', 'Loss of the AR gene', 'AR ligand-domain mutation'], answer: [0, 1, 2, 4],
      explain: 'More, Mini, Make and Mutant. Losing AR is the "ignore" route (NEPC), not a way of keeping AR on.' },
    { type: 'match', q: 'Match the "M" to what it means.',
      pairs: [['More', 'AR gene amplification'], ['Mutant', 'Ligand-domain mutation'], ['Mini', 'AR-V7 splice variant'], ['Make', 'Intratumoral androgen synthesis']],
      explain: 'The five M\'s: More, Mutant, Mini, Make and Miss (bypass).' },
    { type: 'mcq', q: 'Why does AR-V7 weaken enzalutamide?',
      options: ['It speeds up drug breakdown', 'It lacks the ligand-binding domain the drug binds to', 'It removes the AR gene', 'It blocks PSA'], answer: 1,
      explain: 'No ligand-binding domain means nothing for enzalutamide to bind, and AR-V7 is on constitutively.' },
    { type: 'mcq', q: 'Which pair of tumour suppressors is typically lost in neuroendocrine transformation?',
      options: ['RB1 and TP53', 'PTEN and SPOP', 'BRCA2 and ATM', 'APC and VHL'], answer: 0,
      explain: 'RB1 and TP53 loss are hallmarks of neuroendocrine transformation.' },
    { type: 'fill', q: 'A cancer cell changing identity to escape AR drugs is called lineage ______.', answer: ['plasticity'],
      explain: 'Lineage plasticity: from luminal adenocarcinoma toward a stem-like or neuroendocrine state.' },
    { type: 'mcq', q: 'Which markers suggest neuroendocrine differentiation?',
      options: ['PSA and NKX3-1', 'Synaptophysin and chromogranin A', 'AR and FOXA1', 'ERG and SPOP'], answer: 1,
      explain: 'Synaptophysin, chromogranin A and CD56 mark neuroendocrine cells. AR-driven genes (PSA, NKX3-1) fall.' },
    { type: 'mcq', q: 'Why do checkpoint inhibitors help only a few prostate cancer patients?',
      options: ['They kill AR', 'Most tumours are cold: few T cells for the drug to release', 'Prostate cells lack PD-L1 genes', 'They only work in bone'], answer: 1,
      explain: 'Checkpoint drugs cut the brake cable on T cells already present. Cold tumours have few.' }
  ];
  b.cards = [
    { front: 'The three phases in three words', back: 'Obeys (hormone-sensitive), resists (CRPC, still AR-driven), ignores (NEPC / AR-indifferent).' },
    { front: 'Definition of CRPC', back: 'Progression despite castrate testosterone (below about 50 ng/dL). Usually still AR-driven.' },
    { front: 'Biochemical recurrence', back: 'PSA rising again after surgery or radiation, often with no visible tumour on scans.' },
    { front: 'Most common site of spread', back: 'Bone (spine, pelvis), mostly dense osteoblastic lesions. Then lymph nodes. Liver and lung are less common and worse.' },
    { front: 'Batson plexus', back: 'Veins linking the prostate to the vertebrae, one explanation for why prostate cancer spreads to the spine.' },
    { front: 'PSA is AR\'s echo', back: 'PSA is an AR target gene. Rising PSA = AR active. Low PSA with a growing tumour suggests AR-indifferent disease.' },
    { front: 'The Five M\'s', back: 'More AR, Mutant AR, Mini AR (AR-V7), Make own androgen, Miss AR (bypass, e.g. GR).' },
    { front: 'AR amplification', back: 'The AR gene is copied many times, so the cell responds to tiny amounts of androgen.' },
    { front: 'AR-V7', back: 'A splice variant without the ligand-binding domain. Always on, so enzalutamide has nothing to bind.' },
    { front: 'Intratumoral androgen synthesis', back: 'The tumour makes its own androgens (CYP17A1 and others). Abiraterone targets this.' },
    { front: 'Lineage plasticity', back: 'The cell changes identity, from luminal toward stem-like or neuroendocrine, to escape AR drugs.' },
    { front: 'NEPC features', back: 'AR-low, low PSA, RB1 and TP53 loss, MYCN/AURKA gain, synaptophysin and chromogranin A positive. Model: NCI-H660.' },
    { front: 'Why prostate tumours resist checkpoint drugs', back: 'Most are "cold": few T cells and suppressive myeloid cells. Anti-PD-1 only frees T cells that are already there.' },
    { front: 'Castration-resistant vs AR-independent', back: 'Different things. Most CRPC is still AR-dependent. Only NEPC / AR-indifferent disease leaves AR behind.' }
  ];
})();
