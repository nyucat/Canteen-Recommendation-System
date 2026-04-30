from __future__ import annotations

from pathlib import Path

from fastapi import APIRouter

from src.data_preprocess import ensure_processed
from src.user_cluster import build_cluster_profiles, cluster_users

router = APIRouter()

BASE = Path(__file__).resolve().parents[1]
RAW = BASE / "data" / "raw" / "canteen_orders.csv"
PROCESSED = BASE / "data" / "processed" / "cleaned_orders.csv"
OUT = BASE / "data" / "output" / "user_clusters.csv"


@router.get("/user")
def user_cluster(student_id: str, n_clusters: int = 4):
    df = ensure_processed(RAW, PROCESSED)
    clustered = cluster_users(df, n_clusters=n_clusters)
    OUT.parent.mkdir(parents=True, exist_ok=True)
    clustered.to_csv(OUT, index=False, encoding="utf-8-sig")

    row = clustered[clustered["student_id"].astype(str) == str(student_id)]
    if row.empty:
        return {"student_id": student_id, "cluster": None}
    return {"student_id": student_id, "cluster": int(row.iloc[0]["cluster"])}


@router.get("/profile")
def user_cluster_profile(student_id: str = "S0101", n_clusters: int = 4):
    df = ensure_processed(RAW, PROCESSED)
    result = build_cluster_profiles(df, n_clusters=n_clusters, student_id=student_id)
    return result
