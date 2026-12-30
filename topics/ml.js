/* Topic: Machine Learning for Biology. Branch 1 content. Quiz and cards: ml-quiz.js */
registerTopic({
  id: 'ml',
  title: 'Machine Learning for Biology',
  subtitle: 'From the learning loop to biological foundation models, built for an AI research role.',
  icon: '🤖',
  color: '#0ea5b7',
  intro: `
    <p>Start with the pictures and the one or two lines under each. That is enough for a first read. The <b>Go deeper</b> boxes hold the code and the finer points for later.</p>
    <details class="reveal"><summary>What is planned next</summary>
    <p>2 Neural nets and PyTorch, 3 Transformers and attention, 4 Biological data types, 5 Biological foundation models, 6 Training at scale, 7 Evaluation and data curation, 8 Interpretability, 9 Agents and closed-loop discovery. Branches are added when you ask for them.</p></details>`,
  branches: [
    {
      id: 'learning-loop',
      title: 'The Learning Loop',
      summary: 'How a model learns, how it can fool you, and how to check it honestly.',
      content: `
<div class="bigidea"><b>One example for the whole page:</b> you want a computer to look at a cell and say <b>tumour</b> or <b>healthy</b>. You show it many cells with the right answers, and it learns by guessing and correcting itself.</div>

<h2>Picture 1 · Learning is a loop</h2>
<figure class="diagram" data-diagram="learningLoop"><figcaption>Follow the orange dot around the loop.</figcaption></figure>
<ul>
  <li><b>Guess:</b> the model says "tumour" or "healthy".</li>
  <li><b>Grade:</b> compare with the right answer. The <b>loss</b> is one number for how wrong it was.</li>
  <li><b>Nudge:</b> turn the model's knobs (its <b>weights</b>) a little, so the next guess is less wrong.</li>
</ul>
<div class="mnemonic"><div class="m-icon">🧠</div><div class="m-body"><b>Guess. Grade. Nudge. Repeat.</b></div></div>
<details class="reveal"><summary>Test yourself: the loss went down. Is the model better or worse?</summary>
<p><b>Better</b>, on the examples it is practising with. Loss measures how wrong it is, so lower is better.</p></details>
<details class="reveal deeper"><summary>Go deeper: the loop in Python</summary>
<pre><code>for step in range(STEPS):
    preds  = [w * x + b for x in xs]                 # GUESS
    errors = [p - y for p, y in zip(preds, ys)]
    loss   = sum(e * e for e in errors) / len(xs)    # GRADE
    grad_w = 2 * sum(e * x for e, x in zip(errors, xs)) / len(xs)
    grad_b = 2 * sum(errors) / len(xs)
    w -= LEARNING_RATE * grad_w                      # NUDGE
    b -= LEARNING_RATE * grad_b</code></pre>
<p>This model has two knobs, <code>w</code> and <code>b</code>. The slope for each knob (<code>grad_w</code>, <code>grad_b</code>) points uphill, towards more loss. The minus sign makes the step go downhill.</p>
<p><b>Run it:</b> <code>python3 BioStudy/exercises/ml/01_learning_loop.py</code>. Watch <code>w</code> and <code>b</code> approach 3 and 2.</p></details>

<h2>Picture 2 · Which way to nudge? Downhill</h2>
<p>Picture the loss as a valley. The bottom is the best model. The model cannot see the valley, but it can feel the slope under its feet. That slope is the <b>gradient</b>. It points uphill, so the model steps the other way.</p>
<p>The <b>learning rate</b> is the size of each step. Try three settings: 0.05, 0.30 and 1.08.</p>
<div class="lab" data-lab="learningRate"></div>
<div class="mnemonic"><div class="m-icon">⛰️</div><div class="m-body"><b>Too small crawls. Too big flies out.</b></div></div>
<details class="reveal"><summary>Test yourself: the loss shoots up and turns into <code>nan</code>. What do you change first?</summary>
<p>Lower the <b>learning rate</b>. The steps are too big. (<code>nan</code> means "not a number": the loss grew until the computer could not hold it.)</p></details>
<details class="reveal deeper"><summary>Go deeper: how this works in big models</summary>
<ul>
  <li><b>Small batches:</b> checking every example before each step is slow, so real training uses a small random handful each time. This is <b>stochastic gradient descent</b>.</li>
  <li><b>Many layers:</b> <b>backpropagation</b> works out the slope for every weight. It is the chain rule, applied one layer at a time.</li>
  <li><b>Bumpy valleys:</b> real losses are not smooth bowls, but the same method still works well in practice.</li>
</ul></details>

<h2>Picture 3 · Memorising is not learning</h2>
<figure class="diagram" data-diagram="overfit"><figcaption>Both lines fall at first. When the orange one turns back up, the model has started memorising.</figcaption></figure>
<p>A student who memorises last year's answers fails a new exam. A model can do the same: perfect on the cells it studied, poor on new ones. This is <b>overfitting</b>.</p>
<div class="mnemonic"><div class="m-icon">📚</div><div class="m-body"><b>Great on old, bad on new: it memorised.</b></div></div>
<details class="reveal"><summary>Test yourself: the loss is 0.01 on studied cells and 0.80 on new cells. What happened?</summary>
<p><b>Overfitting.</b> It memorised the studied cells. More data helps, and so does stopping earlier, at the green line.</p></details>
<details class="reveal deeper"><summary>Go deeper: fixes, and the opposite problem</summary>
<ul>
  <li><b>Fixes for overfitting:</b> more data, stopping early, a smaller model, or <b>regularisation</b> (tricks such as weight decay and dropout that make memorising harder).</li>
  <li><b>Underfitting</b> is the opposite: poor on old <i>and</i> new cells. The model is too simple or has not trained long enough.</li>
</ul>
<p><b>Run it:</b> <code>python3 BioStudy/exercises/ml/02_overfitting.py</code></p></details>

<h2>Picture 4 · Keep some data hidden</h2>
<figure class="diagram" data-diagram="splits"><figcaption>Split the cells into three piles before you start.</figcaption></figure>
<p>To know whether the model really learned, test it on cells it has never seen. If you keep adjusting the model after looking at the final exam, the score is no longer honest.</p>
<div class="mnemonic"><div class="m-icon">🎓</div><div class="m-body"><b>Practice, mock, final. Open the final once.</b></div></div>
<details class="reveal"><summary>Test yourself: cells from the same patient are in both practice and final. Why is that a problem?</summary>
<p>Cells from one patient look alike, so the final exam contains near-copies of the practice questions. The score looks better than it should. Put each patient in <b>one pile only</b>.</p></details>
<details class="reveal deeper"><summary>Go deeper: data leakage in biology</summary>
<p>When hints about the final exam slip into practice, it is called <b>data leakage</b>. Biology is full of it, because samples are often related:</p>
<ul>
  <li><b>Proteins</b> from one family have similar sequences. Split by family.</li>
  <li><b>Cells</b> from one patient or one batch share quirks. Split by patient or batch.</li>
</ul></details>

<h2>Picture 5 · A high score can still be useless</h2>
<p>You test 1,000 cells and only 10 are tumour. A lazy model that always says "healthy" is right 99% of the time, and finds <b>no tumour cells at all</b>. So <b>accuracy</b> alone can fool you. Ask two better questions:</p>
<figure class="diagram" data-diagram="confusion"><figcaption>A better model on the same 1,000 cells. It raised 8 alarms, and 6 were real.</figcaption></figure>
<div class="mnemonic"><div class="m-icon">🔔</div><div class="m-body"><b>Precision: can I trust its alarms? Recall: did it miss any?</b></div></div>
<details class="reveal"><summary>Test yourself: a model scores 98% accuracy but never finds a rare cell. Which number shows the problem?</summary>
<p><b>Recall.</b> It is 0%, because the model caught none of the real ones.</p></details>
<details class="reveal deeper"><summary>Go deeper: formulas, other scores and choosing a loss</summary>
<ul>
  <li><b>Precision</b> = true positives ÷ all alarms. <b>Recall</b> = true positives ÷ all real cases.</li>
  <li><b>AUROC</b> scores how well the model ranks real cases above the rest. <b>AUPRC</b> is similar but more honest when real cases are rare.</li>
  <li><b>Predicting a number</b> (such as expression level)? Use <b>mean squared error</b> as the loss. It punishes big misses.</li>
  <li><b>Predicting a category</b> (such as cell type, or a hidden amino acid)? Use <b>cross-entropy</b>. It punishes being confident and wrong.</li>
</ul>
<p><b>Run it:</b> <code>python3 BioStudy/exercises/ml/03_metrics.py</code></p></details>

<div class="callout key"><b>The five things to remember</b>
<ul>
  <li><b>Learning is a loop:</b> guess, grade, nudge, repeat.</li>
  <li><b>Step downhill:</b> the learning rate is the step size.</li>
  <li><b>Overfitting is memorising:</b> great on old data, bad on new.</li>
  <li><b>Keep a final exam hidden</b> and open it once.</li>
  <li><b>Accuracy can fool you</b> when the thing you want is rare. Check precision and recall.</li>
</ul></div>
`,
      quiz: [],
      cards: []
    }
  ]
});
