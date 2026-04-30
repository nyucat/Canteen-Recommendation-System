from __future__ import annotations

import pandas as pd


def _period_from_hour(hour: int) -> str:
    if 6 <= hour < 10:
        return "breakfast"
    if 10 <= hour < 14:
        return "lunch"
    if 16 <= hour < 20:
        return "dinner"
    return "late_night"


def add_time_features(df: pd.DataFrame) -> pd.DataFrame:
    data = df.copy()
    data["order_time"] = pd.to_datetime(data["order_time"], errors="coerce")
    data["hour"] = data["order_time"].dt.hour
    data["date"] = data["order_time"].dt.date
    data["period"] = data["hour"].map(_period_from_hour)
    return data


def dashboard_overview(df: pd.DataFrame) -> dict:
    if df.empty:
        return {"totalSales": 0.0, "orderCount": 0, "studentCount": 0, "avgAmount": 0.0}

    order_amount = df.groupby("order_id", as_index=False)["amount"].sum()
    return {
        "totalSales": round(float(df["amount"].sum()), 2),
        "orderCount": int(df["order_id"].nunique()),
        "studentCount": int(df["student_id"].nunique()),
        "avgAmount": round(float(order_amount["amount"].mean()), 2),
    }


def top_dishes(df: pd.DataFrame, n: int = 10) -> pd.DataFrame:
    if df.empty:
        return pd.DataFrame(columns=["dish_name", "sales_qty", "avg_rating", "order_count"])
    return (
        df.groupby("dish_name", as_index=False)
        .agg(
            sales_qty=("quantity", "sum"),
            avg_rating=("rating", "mean"),
            order_count=("order_id", "nunique"),
        )
        .sort_values(["sales_qty", "avg_rating"], ascending=False)
        .head(n)
        .reset_index(drop=True)
    )
