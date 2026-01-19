# app/predictor.py
from statistics import mean
from app.preprocessing import preprocess_history

def predict_expense(history):
    processed = preprocess_history(history)

    totals = processed["totals"]

    if len(totals) < 2:
        raise ValueError("Minimal 2 data histori diperlukan")

    growth_rates = []
    for i in range(1, len(totals)):
        prev = totals[i - 1]
        curr = totals[i]
        if prev > 0:
            growth_rates.append((curr - prev) / prev)

    avg_growth = mean(growth_rates) if growth_rates else 0
    last_total = totals[-1]

    predicted_expense = last_total * (1 + avg_growth)

    if avg_growth > 0.05:
        trend = "up"
    elif avg_growth < -0.05:
        trend = "down"
    else:
        trend = "stable"

    confidence = min(0.9, 0.5 + abs(avg_growth))

    return {
        "predicted_month": "next_month",
        "predicted_expense": round(predicted_expense, 2),
        "trend": trend,
        "confidence": round(confidence, 2)
    }
