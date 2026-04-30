from __future__ import annotations

import pandas as pd
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler

from src.descriptive_analysis import add_time_features


PERIOD_ORDER = ["breakfast", "lunch", "dinner", "late_night"]


def build_user_features(df: pd.DataFrame) -> pd.DataFrame:
    data = add_time_features(df)
    if data.empty:
        return pd.DataFrame(columns=[
            "student_id", "total_amount", "order_count", "avg_ticket", "avg_rating",
            "breakfast_ratio", "lunch_ratio", "dinner_ratio", "late_night_ratio"
        ])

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

    period_count = (
        data.groupby(["student_id", "period"], as_index=False)["order_id"]
        .nunique()
        .rename(columns={"order_id": "period_orders"})
    )
    period_pivot = period_count.pivot(index="student_id", columns="period", values="period_orders").fillna(0)
    period_pivot = period_pivot.reindex(columns=PERIOD_ORDER, fill_value=0)
    period_ratio = period_pivot.div(period_pivot.sum(axis=1).replace(0, 1), axis=0).reset_index()
    period_ratio.columns = ["student_id", "breakfast_ratio", "lunch_ratio", "dinner_ratio", "late_night_ratio"]

    return base.merge(period_ratio, on="student_id", how="left").fillna(0)


def cluster_users(df: pd.DataFrame, n_clusters: int = 4) -> pd.DataFrame:
    feat = build_user_features(df)
    if feat.empty:
        return pd.DataFrame(columns=["student_id", "cluster"])

    X = feat[[
        "total_amount",
        "order_count",
        "avg_ticket",
        "avg_rating",
        "breakfast_ratio",
        "lunch_ratio",
        "dinner_ratio",
        "late_night_ratio",
    ]]
    scaler = StandardScaler()
    Xs = scaler.fit_transform(X)

    n = min(max(2, n_clusters), len(feat))
    model = KMeans(n_clusters=n, random_state=42, n_init=20)
    feat["cluster"] = model.fit_predict(Xs)
    return feat


def build_cluster_profiles(df: pd.DataFrame, n_clusters: int = 4, student_id: str | None = None) -> dict:
    clustered = cluster_users(df, n_clusters=n_clusters)
    if clustered.empty:
        return {"student_id": student_id, "current_cluster": None, "clusters": []}

    total_users = max(len(clustered), 1)
    overall = {
        "avg_ticket": float(clustered["avg_ticket"].mean()),
        "order_count": float(clustered["order_count"].mean()),
    }

    grouped = (
        clustered.groupby("cluster", as_index=False)
        .agg(
            user_count=("student_id", "count"),
            total_amount=("total_amount", "mean"),
            order_count=("order_count", "mean"),
            avg_ticket=("avg_ticket", "mean"),
            avg_rating=("avg_rating", "mean"),
            breakfast_ratio=("breakfast_ratio", "mean"),
            lunch_ratio=("lunch_ratio", "mean"),
            dinner_ratio=("dinner_ratio", "mean"),
            late_night_ratio=("late_night_ratio", "mean"),
        )
        .sort_values("user_count", ascending=False)
        .reset_index(drop=True)
    )

    profiles = []
    for _, row in grouped.iterrows():
        period_name = _dominant_period_name(row)
        label = _cluster_label(row, overall)
        profiles.append({
            "clusterCode": int(row["cluster"]),
            "cluster": label,
            "ratio": round(float(row["user_count"] / total_users * 100), 1),
            "profile": (
                f"人均月消费约 {round(float(row['total_amount']), 2)} 元，"
                f"平均消费 {round(float(row['order_count']), 1)} 次，"
                f"平均客单价 {round(float(row['avg_ticket']), 2)} 元，"
                f"主要集中在{period_name}。"
            ),
            "strategy": _cluster_strategy(label, period_name),
            "avgTicket": round(float(row["avg_ticket"]), 2),
            "avgOrderCount": round(float(row["order_count"]), 1),
            "avgRating": round(float(row["avg_rating"]), 2),
            "dominantPeriod": period_name,
            "userCount": int(row["user_count"]),
        })

    current_cluster = None
    if student_id is not None:
        row = clustered[clustered["student_id"].astype(str) == str(student_id)]
        if not row.empty:
            current_cluster = int(row.iloc[0]["cluster"])

    return {
        "student_id": student_id,
        "current_cluster": current_cluster,
        "clusters": profiles,
    }


def _dominant_period_name(row: pd.Series) -> str:
    ratios = {
        "早餐": float(row["breakfast_ratio"]),
        "午餐": float(row["lunch_ratio"]),
        "晚餐": float(row["dinner_ratio"]),
        "夜宵": float(row["late_night_ratio"]),
    }
    return max(ratios, key=ratios.get)


def _cluster_label(row: pd.Series, overall: dict) -> str:
    avg_ticket = float(row["avg_ticket"])
    order_count = float(row["order_count"])
    breakfast_ratio = float(row["breakfast_ratio"])
    late_night_ratio = float(row["late_night_ratio"])

    if late_night_ratio >= 0.24:
        return "夜宵活跃型"
    if breakfast_ratio >= 0.26:
        return "早餐规律型"
    if order_count >= overall["order_count"] * 1.15:
        return "高频刚需型"
    if avg_ticket >= overall["avg_ticket"] * 1.12:
        return "品质消费型"
    if avg_ticket <= overall["avg_ticket"] * 0.9:
        return "价格敏感型"
    return "平衡稳健型"


def _cluster_strategy(label: str, period_name: str) -> str:
    mapping = {
        "夜宵活跃型": "适合在夜间增加炒饭、面食和饮品组合，并用夜宵券提升转化。",
        "早餐规律型": "适合主推包点、豆浆、粥类高频联购早餐套餐。",
        "高频刚需型": "适合提供高翻台、稳定供应的日常套餐和会员积分机制。",
        "品质消费型": "适合推出精品窗口、新品尝鲜和品质套餐。",
        "价格敏感型": "适合做优惠券、满减和低价组合餐活动。",
        "平衡稳健型": f"适合围绕{period_name}场景做常规套餐和个性化推荐。",
    }
    return mapping.get(label, "适合做基础推荐和常规运营活动。")
