# End-to-End Diabetes Prediction: A Full-Stack ML Application

A complete machine learning solution for predicting diabetes risk using the PIMA Indians Diabetes Database. This project covers the entire workflow from data analysis and model training to deploying a Flask API and an interactive web interface.

---

## Features

- **Exploratory Data Analysis (EDA):** Visualized distributions, correlations, and key insights from the dataset.
- **Data Cleaning & Preprocessing:** Handled physiologically impossible zero-values, missing data imputation, and feature scaling.
- **Multi-Model Evaluation:** Trained Logistic Regression, K-Nearest Neighbors, Random Forest, and XGBoost.
- **Hyperparameter Tuning:** Optimized XGBoost using `GridSearchCV`.
- **Reusable ML Pipeline:** Encapsulated preprocessing and prediction into a single `scikit-learn` pipeline.
- **REST API with Flask:** Exposes a `/predict` endpoint for JSON-based predictions.
- **Interactive Web Interface:** HTML/CSS/JS form for real-time predictions using the Fetch API.

---

## Technology Stack

- **Backend:** Python, Flask  
- **Machine Learning:** Scikit-learn, Pandas, NumPy, XGBoost  
- **Data Visualization:** Matplotlib, Seaborn  
- **Frontend:** HTML, CSS, JavaScript (Fetch API)  
- **Development Environment:** Jupyter Notebook, Git  

---

## Dataset

- **Source:** PIMA Indians Diabetes Database (UCI ML Repository)  
- **Features:** 8 medical indicators — Pregnancies, Glucose, BloodPressure, SkinThickness, Insulin, BMI, DiabetesPedigreeFunction, Age  
- **Target:** `Outcome` (0 = Non-Diabetic, 1 = Diabetic)

### Key Insights

- Glucose has the highest positive correlation with diabetes outcome.  
- BMI and Age also positively correlate with risk.  
- SkinThickness and Insulin are moderately correlated with each other.

---

## Setup and Installation

### Prerequisites

- Python 3.8+  
- Git  

### Steps

1. **Clone the repository**
```bash
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name

# macOS/Linux
python3 -m venv venv
source venv/bin/activate

# Windows
python -m venv venv
.\venv\Scripts\activate

pip install -r requirements.txt



python app.py



Next, I can give you the **API Endpoint section** to add right after this. Do you want me to provide it now?
