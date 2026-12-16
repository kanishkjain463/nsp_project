from typing import Optional
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app = FastAPI(
    title="Project Monitoring AI Service",
    description="Feature engineering, demo risk scoring, and explainability endpoint.",
    version="1.0.0",
)

# Development only. Restrict origins for deployment.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)

class ProjectFeatures(BaseModel):
    project_name: str = Field(min_length=1, max_length=180)
    planned_progress: float = Field(ge=0, le=100)
    actual_progress: float = Field(ge=0, le=100)
    days_delayed: int = Field(ge=0, le=5000)
    cost_overrun_pct: float = Field(ge=0, le=1000)
    budget_crore: float = Field(ge=0)
    sector: Optional[str] = "Infrastructure"

def engineer_features(p: ProjectFeatures) -> dict:
    # Derived features are examples; production definitions should be agreed upon
    # with domain experts and calculated consistently for training and inference.
    progress_gap = max(0.0, p.planned_progress - p.actual_progress)
    return {
        "progress_gap": round(progress_gap, 2),
        "delay_months_approx": round(p.days_delayed / 30.4375, 2),
        "cost_overrun_pct": p.cost_overrun_pct,
        "actual_progress": p.actual_progress,
        "planned_progress": p.planned_progress,
        "budget_crore": p.budget_crore,
    }

def baseline_score(f: dict) -> float:
    # Demonstration-only transparent heuristic, NOT a trained ML model.
    score = (
        min(f["progress_gap"] * 1.15, 40)
        + min(f["delay_months_approx"] * 3.0, 30)
        + min(f["cost_overrun_pct"] * 1.2, 25)
    )
    return round(max(0.0, min(100.0, score)), 1)

def risk_level(score: float) -> str:
    if score >= 75:
        return "Critical"
    if score >= 50:
        return "High"
    if score >= 25:
        return "Medium"
    return "Low"

@app.get("/health")
def health():
    return {"status": "ok", "service": "project-monitoring-ai"}

@app.post("/api/risk/score")
def score_project(p: ProjectFeatures):
    features = engineer_features(p)
    score = baseline_score(features)
    contributions = [
        {"feature": "Progress gap", "value": features["progress_gap"], "impact": round(min(features["progress_gap"] * 1.15, 40), 1)},
        {"feature": "Delay (months approx.)", "value": features["delay_months_approx"], "impact": round(min(features["delay_months_approx"] * 3, 30), 1)},
        {"feature": "Cost overrun (%)", "value": features["cost_overrun_pct"], "impact": round(min(features["cost_overrun_pct"] * 1.2, 25), 1)},
    ]
    biggest = max(contributions, key=lambda x: x["impact"])["feature"]
    advice = {
        "Progress gap": "Review the critical path, contractor milestones, and resource availability.",
        "Delay (months approx.)": "Prepare a time-recovery plan with dated milestones and accountable owners.",
        "Cost overrun (%)": "Audit committed versus actual expenditure and reforecast the remaining budget.",
    }[biggest]
    return {
        "project_name": p.project_name,
        "risk_score": score,
        "risk_level": risk_level(score),
        "features": features,
        "explanation": contributions,
        "early_warning": score >= 50,
        "assistant_message": f"{p.project_name} has {risk_level(score).lower()} demo risk. Main contributing factor: {biggest}. {advice}",
        "model_type": "demonstration heuristic; not a trained XGBoost model",
    }

# XGBoost + SHAP integration outline:
# 1. Train XGBClassifier on labelled historical projects and save the model.
# 2. Load the model at application startup and call model.predict_proba(features).
# 3. Use shap.TreeExplainer(model) to calculate SHAP values for each prediction.
# 4. Return feature names and SHAP contributions in `explanation`.
# Never claim SHAP explanations are available from the baseline heuristic above.
