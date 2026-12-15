import pandas as pd
import numpy as np
from sklearn.preprocessing import LabelEncoder, StandardScaler
from sklearn.model_selection import train_test_split
import joblib
import os

def preprocess_data(file_path):
    df = pd.read_csv(file_path)
    
    # Feature Engineering
    df['Timestamp'] = pd.to_datetime(df['Timestamp'])
    df['Hour'] = df['Timestamp'].dt.hour
    df['DayOfWeek'] = df['Timestamp'].dt.dayofweek
    df['Month'] = df['Timestamp'].dt.month
    
    # Advanced features (simulated for now since synthetic data is simple)
    # In a real scenario, these would come from IP logs, etc.
    df['Income_Usage_Ratio'] = df['Area Income'] / (df['Daily Internet Usage'] + 1)
    df['Time_Usage_Ratio'] = df['Daily Time Spent on Site'] / (df['Daily Internet Usage'] + 1)
    
    # Encoding categorical
    le_device = LabelEncoder()
    df['Device'] = le_device.fit_transform(df['Device'])
    
    le_browser = LabelEncoder()
    df['Browser'] = le_browser.fit_transform(df['Browser'])
    
    # Drop columns that are not useful for basic models
    cols_to_drop = ['Ad Topic Line', 'City', 'Country', 'Timestamp']
    df = df.drop(columns=cols_to_drop)
    
    X = df.drop('Clicked on Ad', axis=1)
    y = df['Clicked on Ad']
    
    # Train-test split
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    # Scaling
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)
    
    # Save objects
    os.makedirs('backend/saved_models', exist_ok=True)
    joblib.dump(scaler, 'backend/saved_models/scaler.pkl')
    joblib.dump(X.columns.tolist(), 'backend/saved_models/feature_names.pkl')
    joblib.dump(le_device, 'backend/saved_models/le_device.pkl')
    joblib.dump(le_browser, 'backend/saved_models/le_browser.pkl')
    
    return X_train_scaled, X_test_scaled, y_train, y_test, X.columns.tolist()

if __name__ == "__main__":
    X_train, X_test, y_train, y_test, features = preprocess_data('dataset/ad_click_dataset.csv')
    print("Preprocessing complete.")
    print(f"Features used: {features}")
