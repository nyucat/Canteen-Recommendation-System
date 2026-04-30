from __future__ import annotations

from pathlib import Path

import pandas as pd

EXPECTED_COLUMNS = [
    "student_id",
    "order_id",
    "order_time",
    "canteen",
    "window",
    "dish_name",
    "category",
    "price",
    "quantity",
    "amount",
    "payment",
    "rating",
]


def load_orders(path: Path) -> pd.DataFrame:
    if not path.exists():
        return pd.DataFrame(columns=EXPECTED_COLUMNS)
    return pd.read_csv(path)


def clean_orders(df: pd.DataFrame) -> pd.DataFrame:
    if df.empty:
        return pd.DataFrame(columns=EXPECTED_COLUMNS)

    data = df.copy()
    missing_cols = [c for c in EXPECTED_COLUMNS if c not in data.columns]
    if missing_cols:
        raise ValueError(f"Missing columns: {', '.join(missing_cols)}")

    data["order_time"] = pd.to_datetime(data["order_time"], errors="coerce")
    for col in ["price", "quantity", "amount", "rating"]:
        data[col] = pd.to_numeric(data[col], errors="coerce")

    data = data.dropna(subset=["student_id", "order_id", "dish_name", "order_time", "price", "quantity"])
    data = data[(data["price"] > 0) & (data["quantity"] > 0)]
    data["quantity"] = data["quantity"].astype(int)
    data["amount"] = (data["price"] * data["quantity"]).round(2)
    data["rating"] = data["rating"].fillna(data["rating"].median()).clip(1, 5)
    data = data.drop_duplicates(subset=["order_id", "dish_name"], keep="first")
    return data[EXPECTED_COLUMNS].sort_values("order_time").reset_index(drop=True)


def ensure_processed(raw_path: Path, processed_path: Path) -> pd.DataFrame:
    if processed_path.exists():
        return load_orders(processed_path)

    raw_df = load_orders(raw_path)
    cleaned = clean_orders(raw_df)
    processed_path.parent.mkdir(parents=True, exist_ok=True)
    cleaned.to_csv(processed_path, index=False, encoding="utf-8-sig")
    return cleaned
