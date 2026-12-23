/* Prostate cancer · Branch 5: quiz and flashcards */
(function () {
  const t = TOPICS.find(x => x.id === 'prostate-cancer');
  const b = t.branches.find(x => x.id === 'genetics');
  b.quiz = [
    { type: 'mcq', q: 'In the TMPRSS2–ERG fusion, what turns ERG on?',
      options: ['A mutation in ERG itself', 'The androgen-responsive TMPRSS2 promoter', 'Loss of PTEN', 'Estrogen signalling'], answer: 1,
      explain: 'ERG is normally off. The rearrangement places it under the TMPRSS2 promoter, which androgens activate.' },
    { type: 'mcq', q: 'Roughly what share of prostate cancers carry TMPRSS2–ERG (Western cohorts)?',
      options: ['About 5%', 'About 10%', 'About 40–50%', 'Over 90%'], answer: 2,
      explain: 'About 40–50%, making it the most common single genomic event.' },
    { type: 'tf', q: 'SPOP mutations and ERG fusions tend to occur together in the same tumour.', answer: false,
      explain: 'They are largely mutually exclusive, which suggests they define different molecular subtypes.' },
    { type: 'mcq', q: 'Which gene normally blocks the PI3K–AKT pathway and is commonly lost in prostate cancer?',
      options: ['MYC', 'PTEN', 'FOXA1', 'ERG'], answer: 1,
      explain: 'PTEN is a tumour suppressor. Losing it leaves AKT constantly on.' },
    { type: 'multi', q: 'Select the genes that are tumour suppressors.',
      options: ['PTEN', 'TP53', 'RB1', 'MYC', 'ERG'], answer: [0, 1, 2],
      explain: 'PTEN, TP53 and RB1 are brakes that get lost. MYC and ERG are oncogenes that get switched on.' },
    { type: 'mcq', q: 'Loss of TP53 and RB1 together is most associated with…',
      options: ['Very early lesions', 'Low-risk disease', 'Late, aggressive disease and neuroendocrine change', 'Good response to hormone therapy'], answer: 2,
      explain: 'Combined TP53 and RB1 loss is a late event and a marker of neuroendocrine transformation.' },
    { type: 'mcq', q: 'Which inherited gene is the most important DNA repair gene in aggressive prostate cancer?',
      options: ['BRCA2', 'HOXB13', 'SPOP', 'NKX3-1'], answer: 0,
      explain: 'Germline BRCA2 mutations raise the risk of aggressive disease and predict PARP inhibitor response.' },
    { type: 'fill', q: 'Cells with defective homologous recombination repair are killed by blocking PARP. This concept is called synthetic ______.', answer: ['lethality', 'lethal'],
      explain: 'Synthetic lethality: losing either repair pathway alone is survivable, but losing both kills the cell.' },
    { type: 'match', q: 'Match each gene with its role.',
      pairs: [['PTEN', 'Blocks PI3K–AKT signalling'], ['FOXA1', 'Pioneer factor that opens chromatin for AR'], ['BRCA2', 'Homologous recombination repair'], ['MYC', 'Oncogene gained on chromosome 8q']],
      explain: 'Each gene has a distinct role: brake, chromatin opener, DNA repair, and growth driver.' },
    { type: 'mcq', q: 'What is special about the AR-V7 splice variant?',
      options: ['It cannot bind DNA', 'It lacks the ligand-binding domain and is always active', 'It is only found in normal prostate', 'It needs more androgen to work'], answer: 1,
      explain: 'AR-V7 has no ligand-binding domain, so it works without androgen and escapes drugs that target that domain.' },
    { type: 'mcq', q: 'Which tumour feature predicts response to immune checkpoint inhibitors?',
      options: ['TMPRSS2–ERG fusion', 'PTEN loss', 'Mismatch repair deficiency (MSI-high)', 'SPOP mutation'], answer: 2,
      explain: 'MMR-deficient tumours are hypermutated and more visible to the immune system.' },
    { type: 'order', q: 'Order these events from earliest to latest in typical progression.',
      items: ['NKX3-1 loss and TMPRSS2–ERG', 'PTEN loss', 'DNA repair gene loss in metastatic disease', 'AR amplification and AR-V7 after therapy', 'TP53 and RB1 loss'],
      explain: 'Early: NKX3-1 and fusion. Then PTEN. Then repair genes in metastasis, AR changes under treatment pressure, and TP53/RB1 loss in the most aggressive disease.' }
  ];
  b.cards = [
    { front: 'What is the TMPRSS2–ERG fusion?', back: 'A rearrangement that puts ERG under the androgen-responsive TMPRSS2 promoter, so androgens switch ERG on. About 40–50% of cases; an early event.' },
    { front: 'Which genes are ETS family fusion partners besides ERG?', back: 'ETV1, ETV4 and FLI1, in a smaller share of cases.' },
    { front: 'What does SPOP do and how is it linked to ERG?', back: 'SPOP tags proteins for degradation. Mutated in about 10% of primaries; SPOP-mutant and ERG-fusion tumours are mostly mutually exclusive.' },
    { front: 'What is FOXA1?', back: 'A pioneer factor that opens chromatin so AR can bind DNA. Mutations change where AR acts.' },
    { front: 'NKX3-1 and MYC: where and what?', back: 'Both on chromosome 8. NKX3-1 (8p) is lost very early; MYC (8q) is gained and drives growth.' },
    { front: 'PTEN: job and consequence of loss?', back: 'Blocks PI3K–AKT. Loss leaves AKT always on, promoting growth and survival. Common, early to mid event.' },
    { front: 'TP53: job and when lost?', back: 'Guardian of the genome that halts or kills cells with damaged DNA. Lost late in aggressive disease.' },
    { front: 'RB1: why does it matter?', back: 'Cell cycle brake. Loss, often with TP53, is linked to neuroendocrine transformation.' },
    { front: 'Which DNA repair pathways matter in prostate cancer?', back: 'Homologous recombination repair (BRCA2, BRCA1, ATM, CDK12, PALB2) and mismatch repair (MLH1, MSH2, MSH6, PMS2).' },
    { front: 'What is synthetic lethality?', back: 'Losing one repair route is survivable; losing both kills the cell. HRR-deficient cells depend on PARP, so PARP inhibitors kill them.' },
    { front: 'Which tumours respond to checkpoint inhibitors?', back: 'Mismatch repair deficient (MSI-high) tumours. They are hypermutated and rare (under 5%).' },
    { front: 'How common are inherited repair mutations in metastatic disease?', back: 'About 10% carry a germline mutation, most often BRCA2. Family history of prostate, breast or ovarian cancer prompts genetic counselling.' },
    { front: 'What is HOXB13 G84E?', back: 'A rare inherited variant linked to early-onset, familial prostate cancer.' },
    { front: 'Three ways AR changes under hormone therapy?', back: 'Amplification (more copies), ligand-binding domain point mutations (T878A, L702H), and splice variants such as AR-V7.' },
    { front: 'AR-V7: what is it?', back: 'A splice variant lacking the ligand-binding domain. Always on, so it ignores androgen and escapes drugs that target that domain.' }
  ];
})();
