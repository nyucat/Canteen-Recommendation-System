from __future__ import annotations

import pandas as pd


def generate_preparation_suggestion(pred_df: pd.DataFrame, safety_factor: float = 1.12) -> pd.DataFrame:
    if pred_df.empty:
        return pd.DataFrame(columns=["date", "dish_name", "predict_sales", "suggested_quantity", "risk_level", "suggestion"])

    out = pred_df.copy()
    out["suggested_quantity"] = (out["predict_sales"] * safety_factor).round().astype(int)

    def risk_row(r):
        if r["predict_sales"] >= 150:
            return "high", "increase preparation"
        if r["predict_sales"] <= 40:
            return "low", "reduce preparation"
        return "normal", "keep stable"

    risk = out.apply(risk_row, axis=1)
    out["risk_level"] = [r[0] for r in risk]
    out["suggestion"] = [r[1] for r in risk]
    return out
