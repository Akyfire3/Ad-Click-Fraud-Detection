# Ad Click Fraud Detection System

A professional-grade machine learning and deep learning system for detecting fraudulent advertisement clicks.

## 🚀 Features
- **Advanced ML Models**: XGBoost, LightGBM, Random Forest, and Gradient Boosting.
- **Deep Learning**: ANN implementation using Scikit-Learn MLP.
- **Modern Dashboard**: Built with React, Vite, and Tailwind CSS.
- **Interactive Visualizations**: Chart.js and Recharts for data insights.
- **Bulk Analysis**: Support for CSV batch processing and report generation.
- **FastAPI Backend**: High-performance asynchronous API.

## 🛠️ Tech Stack
- **Frontend**: React, Vite, Tailwind CSS, Framer Motion, Lucide Icons, Recharts.
- **Backend**: FastAPI, Uvicorn, Pydantic.
- **ML/DL**: Scikit-Learn, XGBoost, LightGBM, Pandas, Numpy.

## 📦 Installation

### Backend
1. Navigate to `backend/`
2. Install dependencies: `pip install -r requirements.txt`
3. Generate synthetic dataset: `python ../dataset/generate_data.py`
4. Train models: `python models/train.py`
5. Run server: `python app.py`

### Frontend
1. Navigate to `frontend/`
2. Install dependencies: `npm install`
3. Start development server: `npm run dev`

## 📊 Performance
The system achieves ~86% accuracy with current synthetic data parameters, demonstrating effective fraud pattern recognition across multiple behavioral features.

## 📂 Project Structure
- `backend/`: FastAPI application and ML logic.
- `frontend/`: React application.
- `dataset/`: Data storage and generation scripts.
- `reports/`: Model comparison and evaluation metrics.
- `notebooks/`: Exploratory Data Analysis.
