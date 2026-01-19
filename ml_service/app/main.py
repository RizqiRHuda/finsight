from fastapi import FastAPI, HTTPException
from app.schemas import ExpensePredictionRequest, ExpensePredictionResponse
from app.predictor import predict_expense

app = FastAPI(title="FinSight ML Service")

@app.get("/")
def health_check():
    return {"status": "ML Service running"}

@app.post("/predict", response_model=ExpensePredictionResponse)
def predict(payload: ExpensePredictionRequest):
    try:
        return predict_expense(payload.history)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
