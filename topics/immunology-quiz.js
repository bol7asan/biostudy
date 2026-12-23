/* Immunology · Branch 1 quiz and flashcards (matches the picture-based branch) */
(function () {
  const t = TOPICS.find(x => x.id === 'immunology');
  const b = t.branches.find(x => x.id === 'foundations');
  b.quiz = [
    { type: 'mcq', q: 'Which analogy fits innate vs adaptive immunity?',
      options: ['Innate = detective, adaptive = smoke alarm', 'Innate = smoke alarm, adaptive = detective', 'Both are smoke alarms', 'Both are detectives'], answer: 1,
      explain: 'Innate is instant and blunt (smoke alarm). Adaptive is slower, exact and remembers (detective).' },
    { type: 'mcq', q: 'Which cell is the "bridge" between the innate and adaptive arms?',
      options: ['Neutrophil', 'NK cell', 'Dendritic cell', 'Red blood cell'], answer: 2,
      explain: 'Dendritic cells are innate cells that capture antigen and switch on adaptive T cells.' },
    { type: 'mcq', q: 'A monocyte can become…',
      options: ['A T cell or a B cell', 'A macrophage or a dendritic cell', 'A neutrophil or an NK cell', 'A platelet'], answer: 1,
      explain: 'Monocytes are myeloid cells that fork into macrophages or monocyte-derived DCs.' },
    { type: 'match', q: 'Match the MHC class to its T cell (use the 8 rule).',
      pairs: [['MHC class I', 'CD8+ killer T cell'], ['MHC class II', 'CD4+ helper T cell']],
      explain: '1 × 8 = 8 and 2 × 4 = 8. MHC I pairs with CD8; MHC II pairs with CD4.' },
    { type: 'mcq', q: 'A virus is replicating inside a muscle cell. Which pathway displays its proteins?',
      options: ['MHC II to CD4+ T cells', 'MHC I to CD8+ T cells', 'Antibodies only', 'Neutrophil granules'], answer: 1,
      explain: 'Proteins made inside the cell are shown on MHC I to CD8+ killer T cells.' },
    { type: 'order', q: 'Put the T cell signals in order: Who? Go! What kind?',
      items: ['Peptide-MHC meets the TCR', 'CD80/86 meets CD28 (co-stimulation)', 'Cytokines set the style of response'],
      explain: 'Signal 1 = who, signal 2 = go, signal 3 = what kind.' },
    { type: 'mcq', q: 'What happens if a T cell gets signal 1 but no signal 2?',
      options: ['It attacks at full strength', 'It becomes anergic (switches off)', 'It turns into a B cell', 'It becomes a dendritic cell'], answer: 1,
      explain: 'Anergy is a safety catch: antigen without co-stimulation shuts the T cell down.' },
    { type: 'fill', q: 'The ability of cDC1 cells to put outside antigen onto MHC I is called cross-______.', answer: ['presentation', 'presenting'],
      explain: 'Cross-presentation lets cDC1 teach CD8+ killers about tumour antigens. These cells depend on Batf3.' },
    { type: 'mcq', q: 'Anti-PD-1 therapy works by…',
      options: ['Adding brand new T cells', 'Cutting the brake cable on existing T cells', 'Making DCs', 'Killing macrophages'], answer: 1,
      explain: 'Checkpoint inhibitors release the brakes on T cells that are already there. With no T cells, they do little.' },
    { type: 'multi', q: 'Which cytokines "cool down" a tumour (suppressive or type 2)?',
      options: ['IL-10', 'TGF-β', 'IL-4 / IL-13', 'IFN-γ', 'TNF-α'], answer: [0, 1, 2],
      explain: 'IL-10, TGF-β, IL-4 and IL-13 dampen anti-tumour immunity. IFN-γ and TNF-α heat it up.' },
    { type: 'match', q: 'Match each tumour trick to the step of the cycle it breaks.',
      pairs: [['Makes RA so monocytes become TAMs, not DCs', 'Steps 2–3 (antigen pick-up and priming)'], ['Loses MHC class I', 'Step 5 (killer sees nothing)'], ['Shows PD-L1', 'Step 5 (killer is switched off)'], ['Dense stroma', 'Step 4 (T cells cannot enter)']],
      explain: 'Ask of any tumour trick: which step of the loop is it breaking?' },
    { type: 'mcq', q: 'Which transcription factor does a monocyte need to become a dendritic cell, and what lowers it in tumours?',
      options: ['Batf3, lowered by IL-10', 'Irf4, lowered by retinoic acid', 'Foxp3, lowered by PD-1', 'AR, lowered by androgens'], answer: 1,
      explain: 'Irf4 drives monocyte-derived DC formation. Tumour retinoic acid lowers it (Devalaraja et al., Cell 2020).' }
  ];
  b.cards = [
    { front: 'Innate vs adaptive: one image each?', back: 'Innate = smoke alarm (instant, blunt, forgets). Adaptive = detective (slow, exact, remembers).' },
    { front: 'Which cell bridges innate and adaptive?', back: 'The dendritic cell: it captures antigen and briefs the T cell.' },
    { front: 'M for Myeloid = ?', back: 'Munchers (neutrophils, monocytes, macrophages). Lymphoid = Learners (T, B, NK).' },
    { front: 'The monocyte fork?', back: 'Macrophage (muffles T cells; TAM in tumours) or dendritic cell (rings the bell, wakes T cells). Tumours push toward macrophages.' },
    { front: 'What does a monocyte need to become a DC?', back: 'Irf4. Tumour retinoic acid lowers Irf4, so fewer DCs and more TAMs.' },
    { front: 'The 8 rule?', back: 'MHC 1 × CD8 = 8; MHC 2 × CD4 = 8. MHC I → CD8 killers; MHC II → CD4 helpers.' },
    { front: 'MHC I vs MHC II: what do they show?', back: 'MHC I: pieces made inside the cell (almost every cell). MHC II: pieces eaten from outside (DC, macrophage, B cell).' },
    { front: 'Cross-presentation?', back: 'cDC1 (Batf3-dependent) put outside antigen on MHC I to teach CD8 killers about tumours.' },
    { front: 'Three signals of T cell activation?', back: 'Who? (peptide-MHC meets TCR). Go! (CD80/86 meets CD28). What kind? (cytokines).' },
    { front: 'Signal 1 without signal 2?', back: 'Anergy: the T cell shuts down. A safety catch against autoimmunity.' },
    { front: 'What do PD-1 and CTLA-4 do, and what does anti-PD-1 do?', back: 'They are T cell brakes. Anti-PD-1 cuts the brake cable on existing T cells; it adds no new ones, so cold tumours respond poorly.' },
    { front: 'Cancer-immunity cycle in one phrase?', back: 'A five-step loop (release, DC pickup, priming, trafficking, killing). A tumour only has to break it once.' },
    { front: 'Hot vs cold cytokines?', back: 'Hot: IFN-γ, TNF-α. Cold: IL-10, TGF-β, IL-4, IL-13. GM-CSF = the growth juice for making DCs and macrophages in a dish.' },
    { front: 'Where does IL-13 link to your RALDH work?', back: 'IL-13 (largely from T cells) induces Raldh in sarcoma tumour cells, boosting RA that pushes monocytes toward TAMs.' }
  ];
})();
