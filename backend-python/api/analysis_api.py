from __future__ import annotations

from pathlib import Path

from fastapi import APIRouter

from src.association_rules import mine_association_rules
from src.data_preprocess import ensure_processed
from src.descriptive_analysis import dashboard_overview

router = APIRouter()

BASE = Path(__file__).resolve().parents[1]
RAW = BASE / "data" / "raw" / "canteen_orders.csv"
PROCESSED = BASE / "data" / "processed" / "cleaned_orders.csv"
OUT_RULES = BASE / "data" / "output" / "association_rules.csv"


@router.get("/overview")
def overview():
    df = ensure_processed(RAW, PROCESSED)
    return dashboard_overview(df)


@router.get("/association")
def association(min_support: float = 0.01, min_confidence: float = 0.1, min_lift: float = 1.0):
    df = ensure_processed(RAW, PROCESSED)
    rules = mine_association_rules(df, min_support=min_support, min_confidence=min_confidence, min_lift=min_lift)
    OUT_RULES.parent.mkdir(parents=True, exist_ok=True)
    rules.to_csv(OUT_RULES, index=False, encoding="utf-8-sig")
    return {"rules": rules.to_dict(orient="records")}
