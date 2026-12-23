/* RALDH topic · Branch 2 quiz and flashcards */
(function () {
  const t = TOPICS.find(x => x.id === 'raldh');
  const b = t.branches.find(x => x.id === 'immune');
  b.quiz = [
    { type: 'mcq', q: 'According to the 2020 Cell study, what does tumour-derived RA do to monocytes?',
      options: ['Pushes them toward dendritic cells', 'Pushes them toward tumour-associated macrophages and away from DCs', 'Kills them', 'Has no effect on their fate'], answer: 1,
      explain: 'RA polarizes intratumoral monocytes toward immunosuppressive TAMs and away from stimulatory DCs.' },
    { type: 'mcq', q: 'Which transcription factor does RA suppress to bias monocytes away from DCs?',
      options: ['Irf4', 'Foxp3', 'AR', 'Myc'], answer: 0,
      explain: 'Irf4 promotes DC development. RA suppresses it.' },
    { type: 'tf', q: 'Retinoic acid has always been shown to act only as an anti-cancer agent.', answer: false,
      explain: 'RA was long considered anti-cancer, but this work shows tumour-derived RA can promote immune suppression.' },
    { type: 'order', q: 'Order the causal chain proposed by the 2020 paper.',
      items: ['TME induces tumour cells to make RA', 'RA acts on intratumoral monocytes', 'Irf4 is suppressed', 'Monocytes become TAMs rather than DCs', 'T cell anti-tumour immunity is weakened'],
      explain: 'Tumour RA → monocytes → Irf4 down → TAMs over DCs → weaker T cell response.' },
    { type: 'mcq', q: 'Which RALDH isozyme was identified as the key driver of RA production in hepatocellular carcinoma?',
      options: ['RALDH1', 'RALDH2', 'RALDH3', 'RALDH4'], answer: 0,
      explain: 'The 2024 study found RALDH1 (ALDH1A1) is the key RA producer in HCC.' },
    { type: 'multi', q: 'What did RALDH1-selective inhibitors do in mouse HCC models?',
      options: ['Reduced tumour growth', 'Reduced number and tumour-supporting function of macrophages', 'Increased T cell infiltration and activation', 'Increased RA production'], answer: [0, 1, 2],
      explain: 'They cut RA production, slowed tumours, reduced supportive macrophages, and raised T cell infiltration and activation.' },
    { type: 'mcq', q: 'Genetically or pharmacologically blocking RA in the sarcoma TME was found to…',
      options: ['Block checkpoint therapy', 'Synergize with immune checkpoint blockade', 'Reduce all immune cells', 'Have no effect on T cells'], answer: 1,
      explain: 'It increased stimulatory monocyte-derived cells, enhanced T cell immunity and worked together with checkpoint blockade.' },
    { type: 'fill', q: 'The abbreviation for the immunosuppressive macrophages found within tumours is ______.', answer: ['TAM', 'TAMs'],
      explain: 'TAM = tumour-associated macrophage.' },
    { type: 'match', q: 'Match each cell with its typical role in the tumour.',
      pairs: [['Tumour cell (RALDH+)', 'Produces retinoic acid'], ['Monocyte', 'Can become TAM or DC'], ['TAM', 'Dampens T cells, supports growth'], ['Dendritic cell', 'Activates T cells']],
      explain: 'The tumour makes RA, the monocyte chooses a fate, TAMs suppress, DCs stimulate.' },
    { type: 'mcq', q: 'What human-data evidence supported the mouse findings in the 2020 paper?',
      options: ['An RA-responsive gene signature in monocytes correlated with an immunosuppressive TME', 'RA levels in urine', 'A clinical trial of RA', 'Tumour size only'], answer: 0,
      explain: 'An RA-responsive signature in human monocytes correlated with an immunosuppressive TME across multiple human tumours.' }
  ];
  b.cards = [
    { front: 'Central claim of Devalaraja et al., Cell 2020?', back: 'Tumour cells make RA, which steers intratumoral monocytes toward immunosuppressive TAMs and away from DCs, via suppression of Irf4.' },
    { front: 'Why is that finding surprising?', back: 'RA was long viewed as an anti-cancer agent (pro-differentiation). Here it promotes immune evasion through myeloid cells.' },
    { front: 'Role of Irf4 in this story?', back: 'A transcription factor that promotes DC development. RA suppresses it, so fewer DCs form.' },
    { front: 'TAM vs DC in a tumour?', back: 'TAM: immunosuppressive, supports growth. DC: immunostimulatory, activates T cells.' },
    { front: 'What happened when RA production or signalling was blocked (2020)?', back: 'More stimulatory monocyte-derived cells, better T cell-dependent anti-tumour immunity, and synergy with checkpoint blockade.' },
    { front: 'Human evidence in the 2020 paper?', back: 'An RA-responsive gene signature in human monocytes correlated with an immunosuppressive TME in multiple tumours.' },
    { front: 'Main finding of Yu et al., Cancer Immunol Res 2024?', back: 'RALDH1 is the key driver of RA production in HCC; RALDH1-selective inhibitors restrained tumour growth in mouse models.' },
    { front: 'How did Raldh1 inhibitors work in HCC mice?', back: 'Fewer and less tumour-supporting macrophages, more T cell infiltration and activation. Good PK, PD and toxicity profiles.' },
    { front: 'Two ways to interrupt the RA axis?', back: 'Stop RA being made (RALDH loss or inhibitors) or stop it being sensed (block RA signalling in myeloid cells).' },
    { front: 'Prostate link: what is established and what is not?', back: 'The papers used sarcoma and HCC models. Applying the axis to prostate cancer is an open question to confirm with your PI.' }
  ];
})();
