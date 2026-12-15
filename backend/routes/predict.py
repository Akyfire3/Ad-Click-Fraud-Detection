from fastapi import APIRouter, UploadFile, File, HTTPException
from pydantic import BaseModel
import pandas as pd
import joblib
import os
import io
from typing import List

router = APIRouter()

# Load models and scaler
SCALER_PATH = 'backend/saved_models/scaler.pkl'
FEATURE_NAMES_PATH = 'backend/saved_models/feature_names.pkl'
BEST_MODEL_NAME_PATH = 'backend/saved_models/best_model_name.txt'

def load_best_model():
    if not os.path.exists(BEST_MODEL_NAME_PATH):
        raise HTTPException(status_code=500, detail="Best model name not found. Train models first.")
    with open(BEST_MODEL_NAME_PATH, 'r') as f:
        model_name = f.read().strip()
    model_path = f'backend/saved_models/{model_name}.pkl'
    if not os.path.exists(model_path):
        raise HTTPException(status_code=500, detail=f"Model file {model_name}.pkl not found.")
    return joblib.load(model_path), model_name

class PredictionInput(BaseModel):
    daily_time_spent: float
    age: int
    area_income: float
    daily_internet_usage: float
    male: int
    hour: int
    day_of_week: int
    month: int
    income_usage_ratio: float
    time_usage_ratio: float
    device: str
    browser: str

@router.post("/single")
async def predict_single(data: PredictionInput):
    model, model_name = load_best_model()
    scaler = joblib.load(SCALER_PATH)
    feature_names = joblib.load(FEATURE_NAMES_PATH)
    le_device = joblib.load('backend/saved_models/le_device.pkl')
    le_browser = joblib.load('backend/saved_models/le_browser.pkl')
    
    # Create dict and encode strings
    data_dict = data.dict()
    try:
        data_dict['Device'] = int(le_device.transform([data_dict.pop('device')])[0])
        data_dict['Browser'] = int(le_browser.transform([data_dict.pop('browser')])[0])
    except ValueError:
        # Fallback for unseen categories
        data_dict['Device'] = 0
        data_dict['Browser'] = 0

    # Map remaining fields to correct case if necessary
    mapping = {
        'daily_time_spent': 'Daily Time Spent on Site',
        'age': 'Age',
        'area_income': 'Area Income',
        'daily_internet_usage': 'Daily Internet Usage',
        'male': 'Male',
        'hour': 'Hour',
        'day_of_week': 'DayOfWeek',
        'month': 'Month',
        'income_usage_ratio': 'Income_Usage_Ratio',
        'time_usage_ratio': 'Time_Usage_Ratio'
    }
    
    final_dict = {mapping.get(k, k): v for k, v in data_dict.items()}
    input_df = pd.DataFrame([final_dict])[feature_names]
    input_scaled = scaler.transform(input_df)
    
    prediction = int(model.predict(input_scaled)[0])
    probability = float(model.predict_proba(input_scaled)[0][1])
    
    return {
        "prediction": prediction,
        "probability": probability,
        "is_fraud": prediction == 1,
        "model_used": model_name
    }

@router.post("/bulk")
async def predict_bulk(file: UploadFile = File(...)):
    if not file.filename.endswith('.csv'):
        raise HTTPException(status_code=400, detail="Only CSV files are allowed.")
    
    model, model_name = load_best_model()
    scaler = joblib.load(SCALER_PATH)
    feature_names = joblib.load(FEATURE_NAMES_PATH)
    le_device = joblib.load('backend/saved_models/le_device.pkl')
    le_browser = joblib.load('backend/saved_models/le_browser.pkl')
    
    contents = await file.read()
    df = pd.read_csv(io.BytesIO(contents))
    
    # Engineering
    if 'Timestamp' in df.columns:
        df['Timestamp'] = pd.to_datetime(df['Timestamp'])
        df['Hour'] = df['Timestamp'].dt.hour
        df['DayOfWeek'] = df['Timestamp'].dt.dayofweek
        df['Month'] = df['Timestamp'].dt.month
    
    df['Income_Usage_Ratio'] = df['Area Income'] / (df['Daily Internet Usage'] + 1)
    df['Time_Usage_Ratio'] = df['Daily Time Spent on Site'] / (df['Daily Internet Usage'] + 1)
    
    # Encoding
    df['Device'] = le_device.transform(df['Device'])
    df['Browser'] = le_browser.transform(df['Browser'])
    
    X = df[feature_names]
    X_scaled = scaler.transform(X)
    predictions = model.predict(X_scaled)
    probabilities = model.predict_proba(X_scaled)[:, 1]
    
    df['prediction'] = predictions
    df['probability'] = probabilities
    df['is_fraud'] = predictions == 1
    
    return df.to_dict(orient='records')
