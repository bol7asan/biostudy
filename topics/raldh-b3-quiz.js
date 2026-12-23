/* RALDH topic · Branch 3 quiz and flashcards */
(function () {
  const t = TOPICS.find(x => x.id === 'raldh');
  const b = t.branches.find(x => x.id === 'methods');
  b.quiz = [
    { type: 'mcq', q: 'Why did the 2020 study make a Raldh1/3 double knockout rather than a Raldh3 knockout alone?',
      options: ['Raldh3 knockout was lethal', 'Deleting Raldh3 alone raised Raldh1 (compensation)', 'Raldh1 is not an RA enzyme', 'Double KOs are cheaper'], answer: 1,
      explain: 'Raldh3 loss caused a compensatory rise in Raldh1, so both were deleted.' },
    { type: 'mcq', q: 'Which method directly quantifies all-trans retinoic acid?',
      options: ['ALDEFLUOR flow cytometry', 'qRT-PCR for Raldh', 'LC/MS', 'Immunohistochemistry'], answer: 2,
      explain: 'LC/MS measures ATRA itself. ALDEFLUOR measures ALDH family activity, and PCR measures RNA.' },
    { type: 'tf', q: 'ALDEFLUOR signal specifically measures RALDH activity and nothing else.', answer: false,
      explain: 'It reports ALDH family activity. The authors checked that RALDH genes were the ALDH genes enriched in positive sarcoma cells.' },
    { type: 'match', q: 'Match each compound or tool to what it does.',
      pairs: [['BMS493', 'Pan-RAR inverse agonist'], ['CH55', 'RAR agonist'], ['C86 (NCT-505)', 'Potent human RALDH1 inhibitor'], ['C99', 'Weaker RALDH1 inhibitor active on mouse']],
      explain: 'BMS493 blocks RAR signalling, CH55 mimics RA, C86 is potent but human-specific, and C99 works in mouse but is weaker.' },
    { type: 'mcq', q: 'Why was C99 needed in the 2024 paper?',
      options: ['C86 and C91 do not inhibit mouse RALDH1', 'C99 is more potent', 'C86 is toxic', 'C99 blocks RAR'], answer: 0,
      explain: 'C86 and C91 are human-specific. C99 inhibits mouse RALDH1, allowing syngeneic models with intact immunity, although it is less potent.' },
    { type: 'mcq', q: 'Which cytokine was found to induce Raldh expression in sarcoma tumour cells, and where did it come from?',
      options: ['IL-2 from NK cells', 'IL-13, largely from T cells', 'IFNγ from CD8 T cells', 'TGF-β from fibroblasts'], answer: 1,
      explain: 'IL-13 (and less so IL-4) induced Raldh in tumour cells; T cells were the main IL-13 source in the TME.' },
    { type: 'mcq', q: 'What did the Batf3 knockout experiment show?',
      options: ['Tumour RA is made by cDC1s', 'Anti-tumour effects of RA reduction needed cDC1s', 'RA suppresses Batf3', 'T cells are not needed'], answer: 1,
      explain: 'DKO tumours grew faster in Batf3 KO mice (no cDC1), so cDC1 cross-presentation was required for the immune response.' },
    { type: 'mcq', q: 'Why did BMS493 fail to help in B16-F10 melanoma?',
      options: ['B16 is resistant to all drugs', 'B16 produces little to no RA', 'B16 lacks PD-1', 'BMS493 cannot enter B16 tumours'], answer: 1,
      explain: 'B16 makes little RA, so blocking RA signalling had nothing to act on. The pathway matters in RA-producing tumours.' },
    { type: 'multi', q: 'In the 2024 HCC study, which results support that C86 acts on target through RALDH1?',
      options: ['RALDH1-KO tumours grew slower', 'RALDH1-KO tumours did not respond further to C86', 'C86 reduced AldeRed activity in tumour cells', 'C86 inhibited mouse RALDH1 strongly'], answer: [0, 1, 2],
      explain: 'KO slowed growth and removed the drug effect, and C86 reduced RALDH activity in tumour cells. C86 does not inhibit mouse RALDH1.' },
    { type: 'order', q: 'Order the logic of the 2020 paper.',
      items: ['TAMs suppress T cells; DCs stimulate them', 'Monocytes become TAMs, not DCs, in the TME', 'Tumour cells make RA; RA acts via RAR on monocytes', 'RA lowers Irf4, favouring macrophages over DCs', 'Blocking tumour RA gives T cell immunity and anti-PD-1 synergy'],
      explain: 'Establish the cell roles, then the skewed monocyte fate, identify RA as the signal, show the Irf4 mechanism, then test therapy.' }
  ];
  b.cards = [
    { front: 'ALDEFLUOR/AldeRed: what and what caveat?', back: 'Fluorescent assay of ALDH activity by flow cytometry. Measures the whole ALDH family, not only RALDH.' },
    { front: 'Best direct proof of RA levels?', back: 'LC/MS measurement of all-trans retinoic acid (ATRA).' },
    { front: 'Why Raldh1/3 double KO in 2020?', back: 'Deleting Raldh3 alone raised Raldh1 (compensation). Re-expressing Raldh2 in DKO cells restored tumour growth, proving RA was the cause.' },
    { front: 'What induces tumour RA production in sarcoma?', back: 'The TME: tumour cells lose RA production in culture and regain it in vivo. IL-13, largely from T cells, induces Raldh.' },
    { front: 'BMS493 vs CH55?', back: 'BMS493: pan-RAR inverse agonist (blocks RA signalling). CH55: RAR agonist (mimics RA).' },
    { front: 'C86, C91 and C99?', back: 'C86 (NCT-505) and C91 (NCT-506): potent human RALDH1 inhibitors, not active on mouse. C99: weaker, works on mouse RALDH1.' },
    { front: 'What did Batf3 KO show in 2020?', back: 'cDC1 cross-presentation was required for the anti-tumour response after reducing tumour RA.' },
    { front: 'Why did RAR blockade not work in B16 melanoma?', back: 'B16 makes little RA. The pathway matters in RA-producing tumours such as sarcoma and HCC.' },
    { front: 'New finding in 2024 about macrophages?', back: 'RA-exposed macrophages promote tumour growth by secreting a soluble mitogenic factor (candidate: Lipocalin-2); RALDH1 loss slows HCC even without T cells.' },
    { front: 'Main caveats of the RALDH1 inhibitor approach?', back: 'Species specificity of C86/C91, compensation by other RALDHs, RA is an essential morphogen, and other cells may also make RA in some tumours.' }
  ];
})();
