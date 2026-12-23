"""
Exercise 1: the learning loop, in plain Python (no installs needed).

We hide a rule  y = 3x + 2  behind noise, then let a model discover it by
repeating:  GUESS -> GRADE -> NUDGE.

Run it:   python3 01_learning_loop.py
"""
import random

random.seed(0)

# ---- things to change (see TRY THIS at the bottom) -------------------------
LEARNING_RATE = 0.1
STEPS = 200
# -----------------------------------------------------------------------------

# 1. DATA: 50 noisy points from the hidden rule
xs = [random.uniform(-1, 1) for _ in range(50)]
ys = [3 * x + 2 + random.gauss(0, 0.2) for x in xs]

# 2. MODEL: a line with two knobs, w (slope) and b (intercept). Start knowing nothing.
w, b = 0.0, 0.0

for step in range(STEPS + 1):
    # GUESS: predict every point
    preds = [w * x + b for x in xs]

    # GRADE: mean squared error (how far off, on average, squared)
    errors = [p - y for p, y in zip(preds, ys)]
    loss = sum(e * e for e in errors) / len(xs)

    # NUDGE: the gradient says which way is uphill for each knob
    grad_w = 2 * sum(e * x for e, x in zip(errors, xs)) / len(xs)
    grad_b = 2 * sum(errors) / len(xs)
    w -= LEARNING_RATE * grad_w      # walk DOWNHILL: subtract the gradient
    b -= LEARNING_RATE * grad_b

    if step % (STEPS // 10) == 0:
        print(f"step {step:4d}   loss {loss:8.4f}   w {w:6.3f}   b {b:6.3f}")

print(f"\nLearned: y = {w:.2f}x + {b:.2f}      (hidden rule: y = 3x + 2)")

# ---- TRY THIS ----------------------------------------------------------------
# 1. Set LEARNING_RATE = 0.001. What happens to the loss after 200 steps?  (too small)
# 2. Set LEARNING_RATE = 1.5.   What happens?                              (too big)
# 3. Set STEPS = 20. Is the model finished learning?
# 4. Change 3 * x + 2 to 3 * x * x + 2. A straight line can no longer fit it.
#    Look at the final loss. What does a model that is too simple look like?
