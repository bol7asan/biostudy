/* Topic: Machine Learning for Biology. Branch 1 content. Quiz and cards: ml-quiz.js */
registerTopic({
  id: 'ml',
  title: 'Machine Learning for Biology',
  subtitle: 'From the learning loop to biological foundation models, built for an AI research role.',
  icon: '🤖',
  color: '#0ea5b7',
  intro: `
    <p><b>How to use this topic:</b> look at the picture in each section first, then read the few lines under it. Every section ends with a memory hook and open <b>Test yourself</b> boxes. Each branch has <b>Try it yourself</b> exercises in the folder <code>BioStudy/exercises/ml</code>. Run them: you only learn to code by writing and changing code.</p>
    <p class="muted">Planned branches: 1 The learning loop · 2 Neural nets and PyTorch · 3 Transformers and attention · 4 Biological data types · 5 Biological foundation models · 6 Training at scale · 7 Evaluation and data curation · 8 Interpretability · 9 Agents and closed-loop discovery. A short application and interview prep branch can be added any time. Branches are added on request.</p>`,
  branches: [
    {
      id: 'learning-loop',
      title: 'The Learning Loop',
      summary: 'Five pictures: the loop, gradient descent, overfitting, the three-way split and the metrics that can lie.',
      content: `
<div class="bigidea"><b>The whole branch in one line:</b> machine learning is a <b>loop</b> (guess, grade, nudge, repeat) that follows the <b>slope downhill</b>. You must test on data the model has <b>never seen</b>, and your <b>metric</b> must fit the problem.</div>

<h2>Picture 1 · The loop</h2>
<figure class="diagram" data-diagram="learningLoop"><figcaption>Animated: the orange dot goes round the loop. Every machine learning model you will meet, including the largest biological foundation models, is some version of this.</figcaption></figure>
<div class="hooks">
  <div class="hook"><div class="h-top">🎯</div><div class="h-name">Model</div><div class="h-say">A function with adjustable knobs (called weights or parameters).</div></div>
  <div class="hook"><div class="h-top">📏</div><div class="h-name">Loss</div><div class="h-say">One number that says how wrong the guesses are. Lower is better.</div></div>
  <div class="hook"><div class="h-top">🧭</div><div class="h-name">Gradient</div><div class="h-say">For every knob: which way makes the loss go up? Go the other way.</div></div>
</div>
<div class="mnemonic"><div class="m-icon">🧠</div><div class="m-body"><b>Guess. Grade. Nudge. Repeat.</b><span class="m-sub">That is all "training" means. A model with 100 billion weights does exactly what a two-knob line does, just many more times.</span></div></div>
<h3>The whole loop in six lines of Python</h3>
<pre><code>for step in range(STEPS):
    preds  = [w * x + b for x in xs]                 # GUESS
    errors = [p - y for p, y in zip(preds, ys)]
    loss   = sum(e * e for e in errors) / len(xs)    # GRADE
    grad_w = 2 * sum(e * x for e, x in zip(errors, xs)) / len(xs)
    grad_b = 2 * sum(errors) / len(xs)
    w -= LEARNING_RATE * grad_w                      # NUDGE
    b -= LEARNING_RATE * grad_b</code></pre>
<details class="reveal"><summary>Test yourself: in the code above, why is there a minus sign in <code>w -= LEARNING_RATE * grad_w</code>?</summary>
<p>The gradient points <b>uphill</b> (the direction the loss increases). To lower the loss you step the <b>opposite</b> way, so you subtract.</p></details>

<div class="tryit"><div class="ti-title">🛠 Try it yourself: exercise 1</div>
Run <code>python3 BioStudy/exercises/ml/01_learning_loop.py</code> and watch the loss fall and <code>w</code>, <code>b</code> approach 3 and 2. Then work through the "TRY THIS" list at the bottom of the file (change the learning rate, the steps, the hidden rule).</div>

<h2>Picture 2 · Gradient descent: rolling downhill in a fog</h2>
<figure class="diagram" data-diagram="gradDescent"><figcaption>Animated: three balls with three learning rates on the same bowl-shaped loss curve.</figcaption></figure>
<div class="mnemonic"><div class="m-icon">🌫️</div><div class="m-body"><b>Downhill in a fog: you only feel the slope under your feet.</b><span class="m-sub">You cannot see the whole landscape. You feel the local slope, take a step of size <i>learning rate</i>, and feel again. Too small a step crawls. Too big a step overshoots and bounces away.</span></div></div>
<ul>
  <li><strong>Learning rate</strong> is the most important dial. When training explodes (loss becomes <code>nan</code>) or barely moves, check it first.</li>
  <li><strong>Real losses are not simple bowls.</strong> They have flat areas and many dips. In practice, large networks still train well with gradient descent.</li>
  <li><strong>Stochastic</strong> gradient descent uses a small random batch of data for each nudge. It is noisier but far cheaper, and it scales to huge datasets.</li>
</ul>
<details class="reveal"><summary>Test yourself: your loss turns into <code>nan</code> after a few steps. What do you suspect first?</summary>
<p>A learning rate that is <b>too large</b>: the steps overshoot more each time until the numbers blow up. Lower it by 10× and try again.</p></details>

<h2>Picture 3 · Memorising vs learning</h2>
<figure class="diagram" data-diagram="overfit"><figcaption>Animated: the blue dot (training) keeps sinking. The orange dot (validation) turns back up. The green line marks the best moment to stop.</figcaption></figure>
<div class="mnemonic"><div class="m-icon">📚</div><div class="m-body"><b>Memorising the answer key is not learning the subject.</b><span class="m-sub">A model with enough capacity can memorise its training examples (train error near zero) and still fail on new data. Only validation loss tells you whether it learned the subject.</span></div></div>
<table>
  <thead><tr><th></th><th>Train error</th><th>Validation error</th><th>Fix</th></tr></thead>
  <tbody>
    <tr><td><b>Underfitting</b> (too simple)</td><td>High</td><td>High</td><td>Bigger model, train longer, better features</td></tr>
    <tr><td><b>Just right</b></td><td>Low</td><td>Low (close to train)</td><td>Ship it</td></tr>
    <tr><td><b>Overfitting</b> (memorising)</td><td>Very low</td><td>Much higher</td><td>More data, regularisation, early stopping, smaller model</td></tr>
  </tbody>
</table>
<details class="reveal"><summary>Test yourself: train loss 0.01, validation loss 0.80. What is happening and what are two fixes?</summary>
<p><b>Overfitting.</b> Fixes: more (or more varied) data, regularisation such as weight decay or dropout, a smaller model, or <b>early stopping</b> at the point where validation loss was lowest.</p></details>
<div class="tryit"><div class="ti-title">🛠 Try it yourself: exercise 2</div>
Run <code>python3 BioStudy/exercises/ml/02_overfitting.py</code>. With k = 1 the training error is exactly zero, but validation error is not the lowest. Find the best k, then follow the "TRY THIS" list.</div>

<h2>Picture 4 · Three exams, never peek at the last</h2>
<figure class="diagram" data-diagram="splits"><figcaption>Split the data into three parts before you do anything else.</figcaption></figure>
<div class="mnemonic"><div class="m-icon">🎓</div><div class="m-body"><b>Practice, mock, final. Never tune on the final.</b><span class="m-sub">Train is for learning. Validation is for decisions (learning rate, model size, when to stop). Test is for one honest score at the very end. If you adjust anything after seeing test results, it has become a validation set and you have lost your honest score.</span></div></div>
<ul>
  <li><strong>Data leakage</strong> means test information sneaks into training (duplicates, related samples, or normalising with statistics from all data). It makes results look great and wrong.</li>
  <li><strong>In biology, random splits often leak.</strong> Proteins in the same family share sequence, so a random split lets the model "recognise" test proteins. Cells from one patient or one batch share quirks. Split by <b>family, patient or batch</b> instead.</li>
</ul>
<details class="reveal"><summary>Test yourself: you train a protein model and split proteins at random. Test accuracy is 97%. What should worry you?</summary>
<p>Close relatives of test proteins are probably in the training set, so the model is partly recalling, not generalising. Re-split by <b>sequence similarity / protein family</b> and see how much the score drops.</p></details>

<h2>Picture 5 · Metrics: when accuracy lies</h2>
<figure class="diagram" data-diagram="confusion"><figcaption>Every classification metric is built from these four boxes.</figcaption></figure>
<div class="mnemonic"><div class="m-icon">🔔</div><div class="m-body"><b>Precision: of my alarms, how many were real? Recall: of the real ones, how many did I catch?</b><span class="m-sub">Accuracy lies when one class is rare. If 99% of samples are negative, "always say negative" scores 99% and finds nothing.</span></div></div>
<table>
  <thead><tr><th>Metric</th><th>Use it when</th><th>Biology example</th></tr></thead>
  <tbody>
    <tr><td><b>Accuracy</b></td><td>Classes are balanced</td><td>Cell type A vs B in equal numbers</td></tr>
    <tr><td><b>Precision / recall</b></td><td>Positives are rare and errors have different costs</td><td>Finding pathogenic variants among millions</td></tr>
    <tr><td><b>AUROC</b></td><td>You want ranking quality across all thresholds</td><td>Scoring candidate genes</td></tr>
    <tr><td><b>AUPRC</b></td><td>Positives are rare (more honest than AUROC then)</td><td>Rare cell type detection</td></tr>
    <tr><td><b>MSE / correlation</b></td><td>The target is a number</td><td>Predicting expression levels</td></tr>
  </tbody>
</table>
<h3>Which loss for which job</h3>
<ul>
  <li><strong>Mean squared error (MSE)</strong> for predicting a number: it punishes big misses most.</li>
  <li><strong>Cross-entropy</strong> for predicting classes: it punishes confident wrong answers most. A model that says "99% sure" and is wrong takes a huge penalty. Language models and protein language models use cross-entropy on the next or masked token.</li>
</ul>
<details class="reveal"><summary>Test yourself: your rare-cell detector reports 98% accuracy but biologists say it finds nothing. What do you check?</summary>
<p><b>Recall and precision</b> on the rare class, and the confusion matrix. With 98% negatives, a model that always says "negative" scores 98%. Use AUPRC or recall at a fixed precision instead.</p></details>
<div class="tryit"><div class="ti-title">🛠 Try it yourself: exercise 3</div>
Run <code>python3 BioStudy/exercises/ml/03_metrics.py</code>. Compare the lazy "always negative" model with the scoring model at three thresholds, then follow the "TRY THIS" list.</div>

<h2>The maths you actually need (four ideas)</h2>
<div class="hooks">
  <div class="hook"><div class="h-top">📈</div><div class="h-name">Slope</div><div class="h-say">A derivative says how much the output changes if you nudge one input. The gradient is all the slopes together.</div></div>
  <div class="hook"><div class="h-top">⛓️</div><div class="h-name">Chain rule</div><div class="h-say">Slopes multiply through a chain of steps. This is backpropagation: no more than the chain rule applied layer by layer.</div></div>
  <div class="hook"><div class="h-top">✖️</div><div class="h-name">Dot product</div><div class="h-say">Multiply and add. Matrix multiplication is thousands of dot products, which is why GPUs help.</div></div>
</div>
<ul>
  <li><strong>Probability:</strong> a model's output can be read as "how likely is each answer". Cross-entropy measures how surprised the model is by the truth.</li>
  <li>You do <b>not</b> need to derive things by hand to start. You need to <b>recognise</b> them in code and in papers.</li>
</ul>
<div class="mnemonic"><div class="m-icon">⛰️</div><div class="m-body"><b>Slope, chain, multiply-and-add, surprise.</b><span class="m-sub">Derivative = slope. Chain rule = backprop. Dot product = matrix multiply. Cross-entropy = surprise.</span></div></div>

<div class="callout key"><b>Key points</b>
<ul>
  <li><strong>The loop:</strong> guess, grade (loss), nudge (gradient), repeat.</li>
  <li><strong>Gradient descent:</strong> step opposite the gradient. Learning rate too small crawls, too big bounces.</li>
  <li><strong>Overfitting:</strong> train falls, validation rises. Stop early, regularise, get more data.</li>
  <li><strong>Splits:</strong> train / validation / test. Never tune on test. Split by family, patient or batch in biology.</li>
  <li><strong>Metrics:</strong> accuracy lies on rare classes. Use precision, recall, AUPRC.</li>
  <li><strong>Losses:</strong> MSE for numbers, cross-entropy for classes.</li>
</ul></div>
`,
      quiz: [],
      cards: []
    }
  ]
});
