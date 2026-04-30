from __future__ import annotations

from pathlib import Path

from fastapi import APIRouter

from src.data_preprocess import ensure_processed
from src.preparation_suggestion import generate_preparation_suggestion
from src.sales_prediction import predict_sales

router = APIRouter()

BASE = Path(__file__).resolve().parents[1]
RAW = BASE / "data" / "raw" / "canteen_orders.csv"
PROCESSED = BASE / "data" / "processed" / "cleaned_orders.csv"
OUT = BASE / "data" / "output" / "prediction_results.csv"


@router.get("/sales")
def sales(dish_name: str, days: int = 7):
    df = ensure_processed(RAW, PROCESSED)
    pred = predict_sales(df, dish_name=dish_name, days=days)
    sug = generate_preparation_suggestion(pred)
    OUT.parent.mkdir(parents=True, exist_ok=True)
    sug.to_csv(OUT, index=False, encoding="utf-8-sig")
    return {
        "dish_name": dish_name,
        "days": days,
        "series": sug.to_dict(orient="records"),
    }
