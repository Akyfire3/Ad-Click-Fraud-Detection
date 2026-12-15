# College Project Report: Ad Click Fraud Detection

## 1. Abstract
Advertisement click fraud is a significant threat to the digital advertising industry. This project implements a robust detection system using Machine Learning (ML) and Deep Learning (DL) to differentiate between legitimate user clicks and fraudulent bot-driven clicks.

## 2. Introduction
Digital advertising is the backbone of the modern internet. However, "click fraud" — where bots or malicious actors click on ads to deplete budgets or generate fake revenue — costs advertisers billions. This system provides a dashboard for real-time and batch fraud detection.

## 3. Methodology
- **Data Collection**: Synthetic data generation mimicking real-world ad click patterns.
- **Preprocessing**: Feature engineering (time-based features, behavioral ratios) and scaling.
- **Model Training**: Implementation of ensemble methods (Random Forest, XGBoost, LightGBM) and Neural Networks (ANN).
- **Evaluation**: Comparison using Accuracy, Precision, Recall, and F1-Score.

## 4. System Architecture
The system follows a modern decoupled architecture:
- **Backend**: FastAPI for high-concurrency requests.
- **Frontend**: React with Vite for a responsive, single-page application experience.
- **Model Storage**: Serialization of trained models and scalers using Joblib.

## 5. Implementation Results
The system successfully identifies fraud patterns based on features such as "Daily Time Spent on Site" and "Daily Internet Usage". XGBoost and Logistic Regression emerged as top performers in initial evaluations.

## 6. Conclusion
The Ad Click Fraud Detection system demonstrates the power of machine learning in cybersecurity. Future work includes implementing SHAP for explainability and integrating real-time IP reputation databases.
