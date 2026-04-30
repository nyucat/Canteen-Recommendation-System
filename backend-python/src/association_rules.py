from __future__ import annotations

from itertools import combinations

import pandas as pd


def mine_association_rules(
    df: pd.DataFrame,
    min_support: float = 0.01,
    min_confidence: float = 0.1,
    min_lift: float = 1.0,
) -> pd.DataFrame:
    if df.empty:
        return pd.DataFrame(columns=["antecedent", "consequent", "support", "confidence", "lift"])

    baskets = df.groupby("order_id")["dish_name"].apply(lambda x: sorted(set(x))).tolist()
    if not baskets:
        return pd.DataFrame(columns=["antecedent", "consequent", "support", "confidence", "lift"])

    total = len(baskets)
    item_count: dict[str, int] = {}
    pair_count: dict[tuple[str, str], int] = {}

    for basket in baskets:
        for item in basket:
            item_count[item] = item_count.get(item, 0) + 1
        for a, b in combinations(basket, 2):
            pair_count[(a, b)] = pair_count.get((a, b), 0) + 1

    rows = []
    for (a, b), cnt in pair_count.items():
        support = cnt / total
        conf_ab = cnt / item_count[a]
        conf_ba = cnt / item_count[b]
        lift_ab = conf_ab / (item_count[b] / total)
        lift_ba = conf_ba / (item_count[a] / total)
        rows.append((a, b, support, conf_ab, lift_ab))
        rows.append((b, a, support, conf_ba, lift_ba))

    rules = pd.DataFrame(rows, columns=["antecedent", "consequent", "support", "confidence", "lift"])
    rules = rules[
        (rules["support"] >= min_support)
        & (rules["confidence"] >= min_confidence)
        & (rules["lift"] >= min_lift)
    ].sort_values(["lift", "confidence", "support"], ascending=False)
    return rules.reset_index(drop=True)
