# app/preprocessing.py
from typing import List
from app.schemas import ExpenseHistoryItem

def preprocess_history(history: List[ExpenseHistoryItem]):
    """
    - sort by month
    - extract totals
    """
    history_sorted = sorted(history, key=lambda x: x.month)

    totals = [item.total for item in history_sorted]
    months = [item.month for item in history_sorted]

    return {
        "months": months,
        "totals": totals
    }
