/* Wet Lab · Branch 1 quiz and flashcards */
(function () {
  const t = TOPICS.find(x => x.id === 'wetlab');
  const b = t.branches.find(x => x.id === 'thinking');
  b.quiz = [
    { type: 'mcq', q: 'A well-designed comparison changes…',
      options: ['Everything', 'Exactly one thing', 'At least three things', 'Nothing'], answer: 1,
      explain: 'One change, one comparison. Otherwise you cannot say which change caused the result.' },
    { type: 'mcq', q: 'Your drug is dissolved in DMSO. What should the drug group be compared with?',
      options: ['Untreated cells', 'Cells given DMSO alone (vehicle)', 'A different cell line', 'The positive control'], answer: 1,
      explain: 'The vehicle group differs from the drug group only by the drug.' },
    { type: 'mcq', q: 'Both the drug and the vehicle groups show fewer cells than untreated. Most likely cause?',
      options: ['The drug is excellent', 'The vehicle is harming the cells', 'The cells are immortal', 'Nothing is wrong'], answer: 1,
      explain: 'The solvent has its own effect, so part of the drop is not due to the drug.' },
    { type: 'mcq', q: 'What does a positive control prove?',
      options: ['The drug works', 'The assay is capable of showing an effect', 'The cells are healthy', 'The result is significant'], answer: 1,
      explain: 'If a known effective treatment shows an effect, the assay can detect one.' },
    { type: 'tf', q: 'If both your drug and your positive control show no effect, you can conclude the drug does nothing.', answer: false,
      explain: 'The assay may be broken. A failed positive control makes a negative result uninterpretable.' },
    { type: 'match', q: 'Match the control to its job.',
      pairs: [['Vehicle', 'Negative control for the solvent'], ['Known toxic drug', 'Positive control'], ['Housekeeping protein', 'Loading control'], ['AR-negative cell line', 'Negative control for an AR drug']],
      explain: 'Each control answers a different "what if the assay misleads me?" question.' },
    { type: 'mcq', q: 'You split one flask of cells into 12 wells and measure each. What is n?',
      options: ['12', '1', '6', '3'], answer: 1,
      explain: 'All wells share one flask, so they are technical replicates. n = 1.' },
    { type: 'mcq', q: 'Treating technical replicates as independent samples is called…',
      options: ['Normalisation', 'Randomisation', 'Pseudoreplication', 'Blinding'], answer: 2,
      explain: 'Pseudoreplication inflates n and makes p-values look better than they are.' },
    { type: 'mcq', q: 'SEM compared with SD is…',
      options: ['Larger and describes spread', 'Smaller (SD ÷ √n) and describes the precision of the mean', 'The same thing', 'Used only for survival data'], answer: 1,
      explain: 'SEM = SD ÷ √n. It shrinks as n rises, so it makes data look tighter than SD does.' },
    { type: 'match', q: 'Match the question to the usual test.',
      pairs: [['Two groups', 't-test'], ['Three or more groups', 'ANOVA'], ['Time until an event', 'Log-rank (Kaplan–Meier)'], ['Counts, yes / no', 'Fisher\'s exact test']],
      explain: 'Two groups t, three or more ANOVA, survival log-rank, counts Fisher.' },
    { type: 'fill', q: 'To show an effect is really due to gene X and not an off-target hit, you perform a ______ experiment (re-express X).', answer: ['rescue'],
      explain: 'Take it away, put it back: loss of function followed by rescue.' },
    { type: 'multi', q: 'Select the habits that reduce bias.',
      options: ['Randomise which animal gets which treatment', 'Score samples without knowing which is which', 'Try tests until one gives p < 0.05', 'Decide the analysis before seeing the data', 'Show only the best blot'], answer: [0, 1, 3],
      explain: 'Randomising, blinding and pre-deciding the analysis reduce bias. The last two inflate false positives.' }
  ];
  b.cards = [
    { front: 'One change, one comparison', back: 'Groups must be identical except for the one thing you changed.' },
    { front: 'What is a vehicle control?', back: 'The solvent alone (e.g. DMSO). The "empty envelope". Compare the drug with the vehicle, not with untreated.' },
    { front: 'Positive control', back: 'A treatment known to work. It proves the assay can show an effect at all.' },
    { front: 'Negative control', back: 'Something that should do nothing (vehicle, inactive compound, AR-negative cell line for an AR drug). Shows the readout does not give false positives.' },
    { front: 'Loading control', back: 'A thing that should not change (housekeeping protein, total cells) used to prove equal amounts went in.' },
    { front: 'Biological vs technical replicate', back: 'Biological = independent animals or independent experiments. Technical = the same sample measured again.' },
    { front: 'What is n?', back: 'The number of independent samples, not the number of wells or measurements.' },
    { front: 'Pseudoreplication', back: 'Treating technical replicates as independent samples. It makes p-values look better than they are.' },
    { front: 'p-value in plain words', back: 'The chance of a difference this large if there were really no effect. Not the probability your hypothesis is true.' },
    { front: 'SD vs SEM', back: 'SD = spread of the data. SEM = SD ÷ √n, the precision of the mean. SEM looks tighter. State which you used.' },
    { front: 'Which test? Two groups', back: 't-test (Mann-Whitney if not bell-shaped).' },
    { front: 'Which test? Three or more groups', back: 'ANOVA with a post-test (Dunnett vs control, Tukey for all pairs). Not many t-tests.' },
    { front: 'Which test? Survival', back: 'Kaplan–Meier curves compared by the log-rank test.' },
    { front: 'Rescue experiment', back: 'Take it away (knock down X), put it back (re-express an siRNA-resistant X). Proves the effect is really X.' },
    { front: 'Two independent siRNAs', back: 'If two different siRNAs give the same result, off-target effects are unlikely.' },
    { front: 'Bias killers', back: 'Randomise, blind, decide the analysis in advance, avoid plate edge effects, show all replicates.' }
  ];
})();
