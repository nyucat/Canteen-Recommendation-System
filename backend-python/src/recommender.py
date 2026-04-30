from __future__ import annotations

import pandas as pd


def recommend_hot_dishes(df: pd.DataFrame, top_n: int = 10) -> pd.DataFrame:
    if df.empty:
        return pd.DataFrame(columns=["dish_name", "score", "reason"])

    stat = (
        df.groupby("dish_name", as_index=False)
        .agg(
            sales_qty=("quantity", "sum"),
            avg_rating=("rating", "mean"),
            order_count=("order_id", "nunique"),
        )
        .copy()
    )
    stat["score"] = (
        stat["sales_qty"] / max(float(stat["sales_qty"].max()), 1.0)
        + stat["avg_rating"] / 5.0
        + stat["order_count"] / max(float(stat["order_count"].max()), 1.0)
    ) / 3.0
    stat["reason"] = "hot dish by sales, rating and reorder frequency"
    return stat.sort_values("score", ascending=False).head(top_n).reset_index(drop=True)


def recommend_for_student(df: pd.DataFrame, student_id: str, top_n: int = 6) -> pd.DataFrame:
    if df.empty:
        return pd.DataFrame(columns=["dish_name", "score", "reason"])

    seen = set(df.loc[df["student_id"].astype(str) == str(student_id), "dish_name"])
    ranked = recommend_hot_dishes(df, max(top_n * 2, top_n))
    if seen:
        ranked = ranked[~ranked["dish_name"].isin(seen)]
    if ranked.empty:
        ranked = recommend_hot_dishes(df, top_n)
    return ranked.head(top_n).reset_index(drop=True)
