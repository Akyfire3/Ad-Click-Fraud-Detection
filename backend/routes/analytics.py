from fastapi import APIRouter, HTTPException
import pandas as pd
import os
import joblib

router = APIRouter()

COMPARISON_PATH = 'reports/model_comparison.csv'
FEATURE_NAMES_PATH = 'backend/saved_models/feature_names.pkl'
BEST_MODEL_NAME_PATH = 'backend/saved_models/best_model_name.txt'

@router.get("/model-comparison")
async def get_model_comparison():
    if not os.path.exists(COMPARISON_PATH):
        raise HTTPException(status_code=404, detail="Model comparison report not found.")
    df = pd.read_csv(COMPARISON_PATH)
    return df.to_dict(orient='records')

@router.get("/feature-importance")
async def get_feature_importance():
    if not os.path.exists(BEST_MODEL_NAME_PATH):
        raise HTTPException(status_code=404, detail="Best model not found.")
    
    with open(BEST_MODEL_NAME_PATH, 'r') as f:
        model_name = f.read().strip()
    
    model_path = f'backend/saved_models/{model_name}.pkl'
    model = joblib.load(model_path)
    feature_names = joblib.load(FEATURE_NAMES_PATH)
    
    importance = []
    if hasattr(model, 'feature_importances_'):
        importance = model.feature_importances_.tolist()
    elif hasattr(model, 'coef_'):
        importance = model.coef_[0].tolist()
    else:
        # For models without direct importance (like MLP), return equal for now or skip
        return {"message": "Feature importance not available for this model type."}
    
    importance_dict = sorted(
        [{"feature": f, "importance": i} for f, i in zip(feature_names, importance)],
        key=lambda x: abs(x['importance']),
        reverse=True
    )
    
    return importance_dict

@router.get("/stats")
async def get_stats():
    # Return some basic stats about the dataset
    df = pd.read_csv('dataset/ad_click_dataset.csv')
    total_clicks = len(df)
    fraud_clicks = int(df['Clicked on Ad'].sum())
    legit_clicks = total_clicks - fraud_clicks
    
    # Geographic stats
    geo_stats = df.groupby('Country')['Clicked on Ad'].agg(['count', 'sum']).reset_index()
    geo_stats.columns = ['country', 'total', 'fraud']
    geo_stats['fraud_rate'] = (geo_stats['fraud'] / geo_stats['total'] * 100).round(2)
    
    # Device/Browser stats
    device_stats = df.groupby('Device')['Clicked on Ad'].agg(['count', 'sum']).reset_index()
    device_stats.columns = ['device', 'total', 'fraud']
    
    browser_stats = df.groupby('Browser')['Clicked on Ad'].agg(['count', 'sum']).reset_index()
    browser_stats.columns = ['browser', 'total', 'fraud']
    
    return {
        "total_samples": total_clicks,
        "fraud_count": fraud_clicks,
        "legit_count": legit_clicks,
        "fraud_percentage": (fraud_clicks / total_clicks) * 100,
        "geo_data": geo_stats.to_dict(orient='records'),
        "device_data": device_stats.to_dict(orient='records'),
        "browser_data": browser_stats.to_dict(orient='records')
    }
