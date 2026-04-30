from __future__ import annotations

from datetime import timedelta

import pandas as pd


def predict_sales(df: pd.DataFrame, dish_name: str, days: int = 7) -> pd.DataFrame:
    if df.empty:
        return pd.DataFrame(columns=["date", "dish_name", "predict_sales"])

    data = df.copy()
    data["order_time"] = pd.to_datetime(data["order_time"], errors="coerce")
    data = data[data["dish_name"] == dish_name]
    if data.empty:
        return pd.DataFrame(columns=["date", "dish_name", "predict_sales"])

    daily = (
        data.groupby(data["order_time"].dt.date, as_index=False)["quantity"].sum().rename(columns={"quantity": "sales"})
    )
    daily = daily.sort_values("order_time" if "order_time" in daily.columns else daily.columns[0])

    # robust rolling baseline
    sales_series = daily["sales"].astype(float)
    baseline = float(sales_series.tail(min(7, len(sales_series))).mean())
    start = pd.to_datetime(data["order_time"].max()).date()

    out = []
    for i in range(1, max(1, days) + 1):
        out.append({
            "date": (start + timedelta(days=i)).isoformat(),
            "dish_name": dish_name,
            "predict_sales": int(round(max(0.0, baseline))),
        })
    return pd.DataFrame(out)
