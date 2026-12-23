/* Cancer Immunotherapy · Branch 1 quiz and flashcards */
(function () {
  const t = TOPICS.find(x => x.id === 'immunotherapy');
  const b = t.branches.find(x => x.id === 'toolbox');
  b.quiz = [
    { type: 'mcq', q: 'What is the first question to ask when choosing an immunotherapy?',
      options: ['Which drug is newest?', 'Which step of the cancer-immunity cycle is broken?', 'Which cell line is used?', 'How high is PSA?'], answer: 1,
      explain: 'Immunotherapy repairs or replaces a broken step, so match the tool to the step.' },
    { type: 'mcq', q: 'A tumour is full of T cells that look exhausted. What fits best?',
      options: ['A checkpoint antibody', 'A CAR-T cell', 'GM-CSF alone', 'A neutrophil boost'], answer: 0,
      explain: 'The T cells are present, so release the brakes (anti-PD-1 or anti-PD-L1).' },
    { type: 'match', q: 'Match each brake to where it acts.',
      pairs: [['CTLA-4', 'Lymph node, at priming'], ['PD-1', 'Inside the tumour, at killing']],
      explain: 'CTLA-4 is the early brake (competes with CD28 for CD80/86). PD-1 is the late brake in tissue.' },
    { type: 'mcq', q: 'CTLA-4 blocks T cell activation by…',
      options: ['Killing dendritic cells', 'Competing with CD28 for CD80/86', 'Blocking the TCR', 'Making IL-10'], answer: 1,
      explain: 'CTLA-4 grabs CD80/86 harder than CD28, taking away the "go" signal.' },
    { type: 'tf', q: 'Checkpoint antibodies work best when tumour-reading T cells are already present.', answer: true,
      explain: 'No engine, no point releasing the brake.' },
    { type: 'tf', q: 'A tumour can turn PD-L1 on in response to an attacking T cell.', answer: true,
      explain: 'IFN-γ from attacking T cells induces PD-L1, so the tumour hides behind the attack.' },
    { type: 'multi', q: 'Which of these do NOT need MHC to recognise the tumour? (select all)',
      options: ['CAR-T', 'TIL', 'T-cell engager (CD3 bispecific)', 'TCR-T'], answer: [0, 2],
      explain: 'CAR-T and engagers see surface proteins. TIL and TCR-T read peptide on MHC.' },
    { type: 'mcq', q: 'A tumour loses MHC class I. Which approach is least affected?',
      options: ['TIL therapy', 'TCR-T', 'CAR-T', 'A peptide vaccine alone'], answer: 2,
      explain: 'CAR-T reads a surface protein directly, so it does not depend on MHC I.' },
    { type: 'mcq', q: 'Why are solid tumours harder for CAR-T than blood cancers?',
      options: ['The cells are too big', 'Antigen is patchy, T cells struggle to get in, and the environment is hostile', 'CAR-T cannot be grown', 'CD19 is absent in blood'], answer: 1,
      explain: 'Blood cancers are easy to reach and often uniformly carry one target like CD19.' },
    { type: 'match', q: 'Match the tumour type to the broken step.',
      pairs: [['Hot', 'The brake'], ['Excluded', 'The border'], ['Cold', 'The start of the cycle']],
      explain: 'Hot: T cells inside, brakes. Excluded: stuck at the wall. Cold: few T cells, so the start is broken.' },
    { type: 'fill', q: 'The 2018 Nobel Prize for checkpoint therapy went to Allison (CTLA-4) and ______ (PD-1).', answer: ['Honjo', 'Tasuku Honjo'],
      explain: 'Allison and Honjo shared the 2018 Nobel Prize in Physiology or Medicine.' },
    { type: 'mcq', q: 'Sipuleucel-T is…',
      options: ['A checkpoint antibody', 'A CAR-T cell', 'An autologous cell vaccine for castration-resistant prostate cancer', 'A BET degrader'], answer: 2,
      explain: 'The patient\'s own antigen-presenting cells are loaded with a prostate antigen plus GM-CSF and given back.' },
    { type: 'mcq', q: 'In the Haldar-lab logic, why could lowering retinoic acid help checkpoint therapy?',
      options: ['It kills tumour cells directly', 'It could bring dendritic cells back so T cells get primed', 'It turns off PD-1', 'It increases AR'], answer: 1,
      explain: 'RA pushes monocytes toward TAMs. Fewer DCs means less T cell priming, so a colder tumour. This is a research idea, not an approved treatment.' }
  ];
  b.cards = [
    { front: 'The first question in immunotherapy?', back: 'Which step of the cancer-immunity cycle is broken?' },
    { front: 'Four tool families?', back: 'Brakes off (checkpoint antibodies), new army (TIL/CAR-T/TCR-T), handcuffs (engagers), lesson plan (vaccines).' },
    { front: 'CTLA-4: where and how?', back: 'Early brake in the lymph node. It competes with CD28 for CD80/86 on the DC.' },
    { front: 'PD-1 and PD-L1?', back: 'Late brake in the tumour. PD-1 is on the T cell, PD-L1 is on the tumour or myeloid cell.' },
    { front: 'Why can attacking T cells make the tumour harder to kill?', back: 'They release IFN-γ, which turns PD-L1 on. The tumour hides behind the attack.' },
    { front: 'Mnemonic for who responds to anti-PD-1?', back: 'No engine, no point releasing the brake: you need tumour-reading T cells already present.' },
    { front: 'Side effects of checkpoint therapy?', back: 'Immune-related inflammation (bowel, thyroid, lung, skin, liver). Usually managed with a pause and steroids.' },
    { front: 'CAR-T in one line?', back: 'T cells engineered with an antibody-like receptor. Sees surface proteins, no MHC needed.' },
    { front: 'TIL in one line?', back: 'T cells taken from the tumour, grown to billions, given back. Needs MHC.' },
    { front: 'T-cell engager?', back: 'Off-the-shelf two-armed antibody: one arm grabs CD3 on a T cell, the other grabs a tumour protein. No MHC needed.' },
    { front: 'Which approaches survive MHC I loss?', back: 'CAR-T and engagers. TIL and TCR-T do not.' },
    { front: 'Hot / excluded / cold?', back: 'Hot: T cells inside (brakes). Excluded: stuck at the wall (border). Cold: few T cells (start of cycle).' },
    { front: 'Sipuleucel-T?', back: 'First approved therapeutic cancer vaccine. Own antigen-presenting cells plus a prostate antigen and GM-CSF. Survival gain of a few months, little PSA change.' },
    { front: 'Why is prostate cancer usually cold?', back: 'Low mutation load, low MHC I, suppressive myeloid cells and the bone environment.' }
  ];
})();
