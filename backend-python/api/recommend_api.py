from __future__ import annotations

from pathlib import Path

import pandas as pd
from fastapi import APIRouter

from src.data_preprocess import ensure_processed
from src.recommender import recommend_for_student

router = APIRouter()

BASE = Path(__file__).resolve().parents[1]
RAW = BASE / "data" / "raw" / "canteen_orders.csv"
PROCESSED = BASE / "data" / "processed" / "cleaned_orders.csv"
OUT = BASE / "data" / "output" / "recommend_results.csv"


@router.get("")
def recommend(student_id: str, top_n: int = 6):
    df = ensure_processed(RAW, PROCESSED)
    rec = recommend_for_student(df, student_id=student_id, top_n=top_n)
    result = {
        "student_id": student_id,
        "recommendations": [
            {
                "dish_name": r["dish_name"],
                "score": round(float(r["score"]), 4),
                "reason": str(r["reason"]),
            }
            for _, r in rec.iterrows()
        ],
    }

    OUT.parent.mkdir(parents=True, exist_ok=True)
    pd.DataFrame(result["recommendations"]).to_csv(OUT, index=False, encoding="utf-8-sig")
    return result
