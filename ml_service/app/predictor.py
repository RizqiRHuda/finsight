from statistics import mean
from datetime import datetime
import pandas as pd
from prophet import Prophet

from app.preprocessing import preprocess_history


def predict_expense(history):
    processed = preprocess_history(history)

    months = processed["months"]
    totals = processed["totals"]

    if len(totals) < 2:
        raise ValueError("Minimal 2 data histori diperlukan")

    # ======================================================
    # 1️⃣ FALLBACK: SIMPLE GROWTH (data < 3 bulan)
    # ======================================================
    if len(totals) < 3:
        return simple_growth_prediction(months, totals)

    # ======================================================
    # 2️⃣ PROPHET MODEL (data >= 3 bulan)
    # ======================================================
    return prophet_prediction(months, totals)


# ======================================================
# SIMPLE GROWTH (RULE BASED)
# ======================================================
def simple_growth_prediction(months, totals):
    growth_rates = []

    for i in range(1, len(totals)):
        prev = totals[i - 1]
        curr = totals[i]
        if prev > 0:
            growth_rates.append((curr - prev) / prev)

    avg_growth = mean(growth_rates) if growth_rates else 0

    # Clamp growth biar tidak ekstrem
    avg_growth = max(min(avg_growth, 0.2), -0.2)

    last_total = totals[-1]
    predicted_expense = last_total * (1 + avg_growth)

    trend = (
        "up" if avg_growth > 0.05 else
        "down" if avg_growth < -0.05 else
        "stable"
    )

    confidence = min(
        0.8,
        0.5 + abs(avg_growth) * (len(totals) / 6)
    )

    predicted_month = next_month(months[-1])

    return {
        "predicted_month": predicted_month,
        "predicted_expense": round(predicted_expense, 2),
        "trend": trend,
        "confidence": round(confidence, 2),
        "model": "simple_growth",
        "based_on_months": len(totals)
    }


# ======================================================
# PROPHET PREDICTION
# ======================================================
def prophet_prediction(months, totals):
    # Prepare dataframe untuk Prophet
    df = pd.DataFrame({
        "ds": [datetime.strptime(m, "%Y-%m") for m in months],
        "y": totals
    })

    model = Prophet(
        yearly_seasonality=False,
        weekly_seasonality=False,
        daily_seasonality=False,
        changepoint_prior_scale=0.2
    )

    model.fit(df)

    future = model.make_future_dataframe(periods=1, freq="MS")
    forecast = model.predict(future)

    predicted_value = forecast.iloc[-1]["yhat"]

    last = totals[-1]
    growth = (predicted_value - last) / last if last > 0 else 0

    trend = (
        "up" if growth > 0.05 else
        "down" if growth < -0.05 else
        "stable"
    )

    confidence = min(0.9, 0.6 + len(totals) * 0.05)

    predicted_month = next_month(months[-1])

    return {
        "predicted_month": predicted_month,
        "predicted_expense": round(predicted_value, 2),
        "trend": trend,
        "confidence": round(confidence, 2),
        "model": "prophet",
        "based_on_months": len(totals)
    }


# ======================================================
# HELPER: NEXT MONTH
# ======================================================
def next_month(month_str):
    dt = datetime.strptime(month_str, "%Y-%m")
    if dt.month == 12:
        return f"{dt.year + 1}-01"
    return f"{dt.year}-{dt.month + 1:02d}"
