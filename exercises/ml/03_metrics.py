"""
Exercise 3: why accuracy can lie, in plain Python.

Imagine screening 1000 samples where only 10 are truly positive (1%),
like finding a rare cell type or a pathogenic variant.

Run it:   python3 03_metrics.py
"""
import random

random.seed(2)

labels = [1] * 10 + [0] * 990               # 10 real positives, 990 negatives
random.shuffle(labels)

def report(name, preds):
    tp = sum(1 for p, y in zip(preds, labels) if p == 1 and y == 1)
    fp = sum(1 for p, y in zip(preds, labels) if p == 1 and y == 0)
    fn = sum(1 for p, y in zip(preds, labels) if p == 0 and y == 1)
    tn = sum(1 for p, y in zip(preds, labels) if p == 0 and y == 0)
    acc = (tp + tn) / len(labels)
    precision = tp / (tp + fp) if tp + fp else 0.0     # of my alarms, how many were real?
    recall = tp / (tp + fn) if tp + fn else 0.0        # of the real ones, how many did I catch?
    print(f"{name:28s} acc {acc:6.1%}   precision {precision:6.1%}   recall {recall:6.1%}   (TP {tp}, FP {fp}, FN {fn}, TN {tn})")

# A lazy model that always answers "negative"
report("always say negative", [0] * len(labels))

# A model that scores each sample; real positives tend to score higher
scores = [random.gauss(0.7 if y == 1 else 0.3, 0.2) for y in labels]
for threshold in (0.3, 0.5, 0.7):
    report(f"threshold {threshold}", [1 if s >= threshold else 0 for s in scores])

# ---- TRY THIS ----------------------------------------------------------------
# 1. The lazy model has ~99% accuracy and catches nothing. Look at its recall.
# 2. As the threshold rises, what happens to precision? to recall? (a trade-off)
# 3. Which threshold would you choose if missing a real positive is very costly?
# 4. Change 10 real positives to 500 (and negatives to 500). Does the lazy model still look good?
