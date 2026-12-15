import pandas as pd
import numpy as np
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier
from sklearn.neural_network import MLPClassifier
from xgboost import XGBClassifier
from lightgbm import LGBMClassifier
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, roc_auc_score
import joblib
import os
from preprocess import preprocess_data

def train_models():
    X_train, X_test, y_train, y_test, features = preprocess_data('dataset/ad_click_dataset.csv')
    
    models = {
        'Logistic Regression': LogisticRegression(),
        'Random Forest': RandomForestClassifier(n_estimators=100, random_state=42),
        'Gradient Boosting': GradientBoostingClassifier(random_state=42),
        'XGBoost': XGBClassifier(use_label_encoder=False, eval_metric='logloss', random_state=42),
        'LightGBM': LGBMClassifier(random_state=42),
        'ANN (MLP)': MLPClassifier(hidden_layer_sizes=(64, 32), max_iter=500, random_state=42)
    }
    
    results = []
    
    os.makedirs('backend/saved_models', exist_ok=True)
    
    for name, model in models.items():
        print(f"Training {name}...")
        model.fit(X_train, y_train)
        
        y_pred = model.predict(X_test)
        y_prob = model.predict_proba(X_test)[:, 1]
        
        metrics = {
            'Model': name,
            'Accuracy': accuracy_score(y_test, y_pred),
            'Precision': precision_score(y_test, y_pred),
            'Recall': recall_score(y_test, y_pred),
            'F1-Score': f1_score(y_test, y_pred),
            'ROC-AUC': roc_auc_score(y_test, y_prob)
        }
        results.append(metrics)
        
        # Save model
        filename = name.lower().replace(' ', '_').replace('(', '').replace(')', '')
        joblib.dump(model, f'backend/saved_models/{filename}.pkl')
    
    results_df = pd.DataFrame(results)
    results_df.to_csv('reports/model_comparison.csv', index=False)
    print("\nModel Training and Comparison Complete. Results saved to reports/model_comparison.csv")
    print(results_df)
    
    # Select best model based on F1-Score
    best_model_name = results_df.iloc[results_df['F1-Score'].idxmax()]['Model']
    print(f"\nBest Model: {best_model_name}")
    
    # Save the name of the best model
    with open('backend/saved_models/best_model_name.txt', 'w') as f:
        f.write(best_model_name.lower().replace(' ', '_').replace('(', '').replace(')', ''))

if __name__ == "__main__":
    train_models()
