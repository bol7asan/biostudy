"""
Exercise 2: memorising vs learning (overfitting), in plain Python.

The model is "k nearest neighbours": to predict a point, average the k closest
training points.  k = 1 just copies the nearest training point (pure memorising).
Bigger k smooths things out.

Run it:   python3 02_overfitting.py
"""
import math
import random

random.seed(1)

def make_data(n):
    xs = [random.uniform(0, 6) for _ in range(n)]
    ys = [math.sin(x) + random.gauss(0, 0.4) for x in xs]   # a wave plus noise
    return list(zip(xs, ys))

train = make_data(40)
val = make_data(40)          # held-out data the model never trains on

def predict(x, data, k):
    nearest = sorted(data, key=lambda p: abs(p[0] - x))[:k]
    return sum(y for _, y in nearest) / k

def mse(data, reference, k):
    return sum((predict(x, reference, k) - y) ** 2 for x, y in data) / len(data)

print(" k   train error   validation error")
for k in (1, 2, 3, 5, 8, 12, 20, 40):
    print(f"{k:2d}   {mse(train, train, k):10.3f}   {mse(val, train, k):14.3f}")

# ---- TRY THIS ----------------------------------------------------------------
# 1. Find k = 1. Why is the TRAIN error exactly zero? (Each point's nearest neighbour is itself.)
# 2. Which k gives the lowest VALIDATION error? That is the best model.
# 3. At k = 40 both errors are high. That is underfitting (too simple).
# 4. Change make_data(40) for the training set to make_data(400). Does the best k move?
# 5. Change the noise 0.4 to 1.0. Does a smoother model (larger k) win by more?
