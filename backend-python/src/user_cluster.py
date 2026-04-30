from __future__ import annotations

import pandas as pd
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler

from src.descriptive_analysis import add_time_features


def build_user_features(df: pd.DataFrame) -> pd.DataFrame:
    data = add_time_features(df)
    base = (
        data.groupby("student_id", as_index=False)
        .agg(
            total_amount=("amount", "sum"),
            order_count=("order_id", "nunique"),
            avg_ticket=("amount", "mean"),
            avg_rating=("rating", "mean"),
        )
        .fillna(0)
    )
    return base


def cluster_users(df: pd.DataFrame, n_clusters: int = 4) -> pd.DataFrame:
    feat = build_user_features(df)
    if feat.empty:
        return pd.DataFrame(columns=["student_id", "cluster"])

    X = feat[["total_amount", "order_count", "avg_ticket", "avg_rating"]]
    scaler = StandardScaler()
    Xs = scaler.fit_transform(X)

    n = min(max(2, n_clusters), len(feat))
    model = KMeans(n_clusters=n, random_state=42, n_init=20)
    feat["cluster"] = model.fit_predict(Xs)
    return feat[["student_id", "cluster"]]
