from pydantic import BaseModel
from typing import List


class ExpenseHistoryItem(BaseModel):
    month: str        
    total: float


class ExpensePredictionRequest(BaseModel):
    user_id: str
    history: List[ExpenseHistoryItem]


class ExpensePredictionResponse(BaseModel):
    predicted_month: str
    predicted_expense: float
    trend: str
    confidence: float
