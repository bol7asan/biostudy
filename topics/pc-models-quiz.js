/* Prostate cancer · Cell Lines & Models: quiz and flashcards */
(function () {
  const t = TOPICS.find(x => x.id === 'prostate-cancer');
  const b = t.branches.find(x => x.id === 'models');
  b.quiz = [
    { type: 'multi', q: 'Select the AR-negative cell lines.',
      options: ['LNCaP', 'VCaP', 'PC-3', 'DU145', '22Rv1'], answer: [2, 3],
      explain: 'PC-3 and DU145 have no AR. "L and V have AR, P and D don\'t."' },
    { type: 'match', q: 'Match each cell line to where it came from.',
      pairs: [['LNCaP', 'Lymph node'], ['VCaP', 'Vertebra'], ['DU145', 'Brain'], ['PC-3', 'Bone']],
      explain: 'L = lymph node, V = vertebra, D = dura (brain). PC-3 is the one left: bone.' },
    { type: 'mcq', q: 'Which line carries the TMPRSS2–ERG fusion and is the standard ERG-positive model?',
      options: ['LNCaP', 'VCaP', 'PC-3', 'DU145'], answer: 1,
      explain: 'VCaP is ERG-fusion positive. LNCaP does not carry the fusion.' },
    { type: 'mcq', q: 'Why is 22Rv1 relatively resistant to enzalutamide?',
      options: ['It has no AR at all', 'It expresses AR-V7, which lacks the ligand-binding domain', 'It is a normal prostate cell', 'It grows only in androgen'], answer: 1,
      explain: 'Enzalutamide acts on the ligand-binding domain. AR-V7 does not have one, so it stays on.' },
    { type: 'mcq', q: 'LNCaP is a good model because it is…',
      options: ['AR-negative', 'Androgen-responsive: add androgen and it grows and makes PSA', 'Neuroendocrine', 'A mouse cell line'], answer: 1,
      explain: 'LNCaP is the classic androgen-responsive line.' },
    { type: 'mcq', q: 'You are testing an AR inhibitor. Which line is the sensible negative control?',
      options: ['LNCaP', 'VCaP', 'DU145', 'C4-2'], answer: 2,
      explain: 'DU145 has no AR, so an AR inhibitor has no target there.' },
    { type: 'mcq', q: 'What are C4-2 cells?',
      options: ['A normal prostate line', 'LNCaP that was grown in castrated mice and became castration-resistant', 'A neuroendocrine line', 'A mouse line'], answer: 1,
      explain: 'C4-2 gives a before-and-after pair with its LNCaP parent.' },
    { type: 'mcq', q: 'Why can\'t a human cell line in a nude mouse test an immunotherapy?',
      options: ['Nude mice have no tumours', 'The mouse has no working immune system, so there is nothing for the drug to act on', 'Human cells cannot grow in mice', 'Immunotherapy only works in dishes'], answer: 1,
      explain: 'Human cells need an immune-deficient host to avoid rejection, which removes the immune system you wanted to study.' },
    { type: 'multi', q: 'Select the models that have an intact immune system.',
      options: ['LNCaP xenograft in a nude mouse', 'MyC-CaP in an FVB mouse', 'TRAMP mouse', 'Cell line in a dish', 'Patient-derived xenograft in NSG mice'], answer: [1, 2],
      explain: 'Syngeneic (MyC-CaP in FVB) and GEMMs (TRAMP) have normal immune systems. Dishes and xenografts do not.' },
    { type: 'order', q: 'Order the models from easiest to most realistic.',
      items: ['Cell line in a dish', 'Organoid', 'Xenograft in a mouse', 'Genetically engineered mouse'],
      explain: 'Dish → organoid → xenograft → GEMM. Realism rises as speed and cost fall.' },
    { type: 'fill', q: 'To remove androgens from culture medium you use ______-stripped serum.', answer: ['charcoal', 'charcoal-'],
      explain: 'Charcoal-stripped serum removes hormones, so you can add androgen back deliberately (DHT or R1881).' },
    { type: 'mcq', q: 'The TRAMP mouse is driven by…',
      options: ['Pten loss', 'SV40 large T antigen under the probasin promoter', 'Human ERG under the TMPRSS2 promoter', 'Hi-Myc'], answer: 1,
      explain: 'TRAMP uses SV40 T antigen driven by the probasin promoter and often gives neuroendocrine-like tumours.' }
  ];
  b.cards = [
    { front: 'Which cell lines are AR-positive, and which AR-negative?', back: 'AR+: LNCaP, VCaP (and 22Rv1 with AR-V7). AR−: PC-3, DU145. "L and V have AR. P and D don\'t."' },
    { front: 'Origin of LNCaP / VCaP / DU145 / PC-3', back: 'LNCaP: lymph node. VCaP: vertebra. DU145: dura/brain. PC-3: bone.' },
    { front: 'LNCaP: what to remember', back: 'Androgen-responsive, AR with a T877A mutation, PTEN-null, makes PSA. Parent of C4-2.' },
    { front: 'VCaP: what to remember', back: 'AR amplified, PSA+, carries TMPRSS2–ERG, from a vertebral metastasis.' },
    { front: '22Rv1: what to remember', back: 'From a xenograft that relapsed after castration. Expresses AR-V7, so it is relatively resistant to enzalutamide.' },
    { front: 'PC-3 and DU145', back: 'AR-negative and PSA-negative, androgen-independent. PC-3: PTEN + TP53 lost. DU145: RB1 loss.' },
    { front: 'C4-2', back: 'LNCaP grown in castrated mice. A castration-resistant version of the same background.' },
    { front: 'NCI-H660', back: 'AR-negative neuroendocrine prostate cancer line (NEPC model).' },
    { front: 'The model ladder', back: 'Dish → organoid → xenograft → GEMM / syngeneic. More realistic, slower and costlier each step.' },
    { front: 'Xenograft vs syngeneic', back: 'Xenograft: human cells in an immune-deficient mouse. Syngeneic: mouse cells in a mouse of the same strain, so the immune system works.' },
    { front: 'Which mouse models have a working immune system?', back: 'GEMMs (Pten loss, Hi-Myc, TRAMP) and syngeneic models (MyC-CaP in FVB, TRAMP-C and RM-1 in C57BL/6).' },
    { front: 'TRAMP mouse', back: 'SV40 large T antigen driven by the probasin promoter. Often aggressive with neuroendocrine features.' },
    { front: 'Why charcoal-stripped serum?', back: 'Normal serum contains androgens. CSS removes them so you can add DHT or R1881 on purpose.' },
    { front: 'Housekeeping for cell lines', back: 'Authenticate with STR profiling, test for mycoplasma, avoid high passage numbers (genetic drift).' }
  ];
})();
