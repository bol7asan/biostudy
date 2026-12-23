/* RALDH topic · Branch 1 quiz and flashcards */
(function () {
  const t = TOPICS.find(x => x.id === 'raldh');
  const b = t.branches.find(x => x.id === 'basics');
  b.quiz = [
    { type: 'mcq', q: 'What does RALDH convert?',
      options: ['Retinol to retinyl ester', 'Retinal to retinoic acid', 'Retinoic acid to inactive metabolites', 'Beta-carotene to retinol'], answer: 1,
      explain: 'RALDH oxidizes retinaldehyde (retinal) to retinoic acid, the second step of RA synthesis.' },
    { type: 'match', q: 'Match the RALDH name to the gene name.',
      pairs: [['RALDH1', 'ALDH1A1'], ['RALDH2', 'ALDH1A2'], ['RALDH3', 'ALDH1A3'], ['RALDH4', 'ALDH8A1']],
      explain: 'RALDH1, 2 and 3 map to ALDH1A1, 1A2 and 1A3. RALDH4 is ALDH8A1.' },
    { type: 'order', q: 'Put the steps in order, from dietary vitamin A to cleared signal.',
      items: ['Retinol enters the cell (RBP4 and STRA6)', 'Retinol is oxidized to retinal (RDH10)', 'Retinal is oxidized to retinoic acid (RALDH)', 'RA binds RAR/RXR and activates RARE genes', 'CYP26 breaks RA down'],
      explain: 'Uptake, step 1 (retinal), step 2 (RA, via RALDH), nuclear signalling, then clearance by CYP26.' },
    { type: 'mcq', q: 'Which enzymes degrade retinoic acid?',
      options: ['RDH10', 'LRAT', 'CYP26', 'STRA6'], answer: 2,
      explain: 'CYP26A1, B1 and C1 oxidize RA into inactive forms. LRAT stores retinol, STRA6 imports it.' },
    { type: 'tf', q: 'RALDH is the enzyme that turns retinol into retinal.', answer: false,
      explain: 'That is step 1, done by RDH10 and alcohol dehydrogenases. RALDH does step 2, retinal to RA.' },
    { type: 'mcq', q: 'In blood, retinol is carried by…',
      options: ['Albumin only', 'RBP4', 'RARα', 'CYP26'], answer: 1,
      explain: 'Retinol-binding protein 4 (RBP4) carries retinol, and STRA6 helps cells take it up.' },
    { type: 'mcq', q: 'Which isoform is the main RA source in the embryo and in gut dendritic cells?',
      options: ['ALDH1A1', 'ALDH1A2', 'ALDH1A3', 'ALDH8A1'], answer: 1,
      explain: 'ALDH1A2 (RALDH2). Its loss in mice is lethal around mid-gestation.' },
    { type: 'multi', q: 'Select the true statements about ALDH enzymes.',
      options: ['They can detoxify aldehydes from lipid peroxidation', 'They are only involved in retinoic acid synthesis', 'ALDH1A1 can inactivate some chemotherapy drug metabolites', 'ALDH activity and RA signalling are identical readouts'], answer: [0, 2],
      explain: 'ALDHs have detox roles beyond RA. ALDH activity and RA signalling are related but not the same.' },
    { type: 'fill', q: 'Retinoic acid receptors bind DNA at sequences called ______ (abbreviation).', answer: ['RARE', 'RAREs'],
      explain: 'RARE = retinoic acid response element.' },
    { type: 'mcq', q: 'Why does the RALDH step get special attention?',
      options: ['It is reversible', 'It is irreversible and a key control point for RA production', 'It happens only in the liver', 'It is not needed for RA'], answer: 1,
      explain: 'Retinal to RA is irreversible, so RALDH expression strongly determines how much RA a tissue makes.' }
  ];
  b.cards = [
    { front: 'What does RALDH stand for and what does it do?', back: 'Retinaldehyde dehydrogenase. Oxidizes retinal to retinoic acid (step 2 of RA synthesis).' },
    { front: 'RALDH1, 2, 3: gene names?', back: 'ALDH1A1, ALDH1A2, ALDH1A3 (the numbers match). RALDH4 = ALDH8A1.' },
    { front: 'Which enzymes do step 1 (retinol → retinal)?', back: 'RDH10 and alcohol dehydrogenases (ADHs).' },
    { front: 'How does retinol get into cells?', back: 'Bound to RBP4 in blood, imported by the receptor STRA6. The liver stores it as retinyl esters via LRAT.' },
    { front: 'What clears retinoic acid?', back: 'CYP26A1, B1 and C1 oxidize RA into inactive forms, keeping signals local and short-lived.' },
    { front: 'RA receptors and the DNA element they bind?', back: 'RAR/RXR heterodimers bind RARE (retinoic acid response element) to switch genes on.' },
    { front: 'Which isoform is the main embryonic RA source?', back: 'ALDH1A2 (RALDH2). Knockout mice die around E10.5 with heart and axis defects.' },
    { front: 'Why is the RALDH step a control point?', back: 'It is irreversible, so RALDH expression largely sets RA output. CYP26 sets the clearing end.' },
    { front: 'Non-RA roles of ALDH enzymes?', back: 'Detoxifying aldehydes (e.g. lipid peroxidation products) and inactivating some drugs such as active cyclophosphamide metabolites.' },
    { front: 'Why separate ALDH activity from RA signalling in experiments?', back: 'ALDH activity can reflect detox or stemness without RA signalling. Use RA reporters or RARE target genes to read RA output directly.' }
  ];
})();
