from fastapi import FastAPI
from api.recommend_api import router as recommend_router
from api.analysis_api import router as analysis_router
from api.prediction_api import router as prediction_router
from api.cluster_api import router as cluster_router

app = FastAPI(title="Canteen Python Service", version="0.2.0")

app.include_router(recommend_router, prefix="/python/recommend", tags=["recommend"])
app.include_router(analysis_router, prefix="/python/analysis", tags=["analysis"])
app.include_router(prediction_router, prefix="/python/prediction", tags=["prediction"])
app.include_router(cluster_router, prefix="/python/cluster", tags=["cluster"])


@app.get("/health")
def health() -> dict:
    return {"status": "ok"}
