"""Where the 60%, 50% and 99% on stock.html come from.

Run:  python notes/stockmodel-replay.py <path to a StockModel clone>

Takes the feature code and prices that StockModel had on 11 March 2025 (commit 7d8458e) and trains the same kind
of random forest twice: once on that version's question, whether today's close beat yesterday's, and once on
whether the next close beats today's. The last 20% of days are kept out of training. Only the settings searched
are fewer than in the original, to keep it short.

Result on 31 December 2026, share of unseen days right (349 days each):

              same day   next day   next day, on its own training days
    GOOG      59.6%      50.1%      99%
    A         58.5%      51.0%      72%
    BABA      62.5%      51.6%      72%
    AAPL      55.6%      49.3%      72%
    NVDA      61.3%      46.1%      67%
    Average   59.5%      49.6%
"""

import io
import subprocess
import sys

import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score
from sklearn.model_selection import GridSearchCV, TimeSeriesSplit

COMMIT = "7d8458e"
SETTINGS = {
    "n_estimators": [200], "max_depth": [10, 5, None], "min_samples_split": [5, 30],
    "min_samples_leaf": [2, 20], "max_features": ["sqrt"], "class_weight": ["balanced"],
}


def old_file(path):
    command = ["git", "-C", sys.argv[1], "show", f"{COMMIT}:{path}"]
    return subprocess.run(command, capture_output=True, check=True).stdout.decode("utf-8")


code = {}
exec(old_file("Features.py"), code)  # the features exactly as they were

for symbol in ("GOOG", "A", "BABA", "AAPL", "NVDA"):
    text = old_file(f"Backup/{symbol}.csv").replace("\r", "")
    names, first = (line.split(",") for line in text.split("\n")[:2])
    if len(first) == len(names) + 1:
        names.append("Volume")  # some old files leave the last column unnamed
    prices = pd.read_csv(io.StringIO(text), header=0, names=names)
    prices = prices[prices["Date"] < "2024-01-01"].reset_index(drop=True)
    features = code["calculate_features"](prices)
    close = prices["Close"].loc[features.index]
    usable = close.diff().notna() & close.shift(-1).notna()
    for question, answer in (("same day", close.diff() > 0), ("next day", close.shift(-1) > close)):
        X, y = features[usable], answer[usable].astype(int)
        cut = int(len(X) * 0.8)
        search = GridSearchCV(RandomForestClassifier(random_state=42), SETTINGS, cv=TimeSeriesSplit(5), scoring="f1", n_jobs=4)
        search.fit(X[:cut], y[:cut])
        unseen = accuracy_score(y[cut:], search.predict(X[cut:]))
        trained = accuracy_score(y[:cut], search.predict(X[:cut]))
        print(f"{symbol:5} {question}: unseen {unseen:.1%}, trained on {trained:.1%}, {len(X) - cut} days", flush=True)
