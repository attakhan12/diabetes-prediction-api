# app.py

from flask import Flask, request, jsonify, render_template
import joblib
import pandas as pd

# --- Load the Trained Machine Learning Pipeline ---
pipeline_path = 'diabetes_pipeline.joblib'
loaded_pipeline = joblib.load(pipeline_path)
print(f"✅ Model pipeline from '{pipeline_path}' loaded successfully.")

# --- Create Flask app ---
app = Flask(__name__)

# --- Default values and expected feature order ---
default_values = {
    "Pregnancies": 0,
    "Glucose": 120,
    "BloodPressure": 70,
    "SkinThickness": 20,
    "Insulin": 79,
    "BMI": 25.0,
    "DiabetesPedigreeFunction": 0.5,
    "Age": 30
}

feature_order = [
    "Pregnancies","Glucose","BloodPressure","SkinThickness",
    "Insulin","BMI","DiabetesPedigreeFunction","Age"
]

# --- Route to serve the HTML page ---
@app.route('/')
def home_page():
    # Ensure your index.html is inside the 'templates' folder
    return render_template('index.html')

# --- Prediction Endpoint ---
@app.route('/predict', methods=['POST'])
def predict():
    try:
        # --- Get JSON data ---
        data = request.get_json()
        if not isinstance(data, dict):
            return jsonify({"error": "Invalid JSON format"}), 400

        # --- Fill missing fields and type-check ---
        for key, default in default_values.items():
            value = data.get(key, default)
            try:
                if isinstance(default, int):
                    data[key] = int(value)
                elif isinstance(default, float):
                    data[key] = float(value)
            except ValueError:
                return jsonify({"error": f"Invalid type for {key}, must be numeric"}), 400

        # --- Keep only expected features and reorder ---
        input_df = pd.DataFrame([{k: data[k] for k in feature_order}])

        # --- Make predictions ---
        prediction = loaded_pipeline.predict(input_df)[0]
        probability = (
            float(loaded_pipeline.predict_proba(input_df)[0][1])
            if hasattr(loaded_pipeline, "predict_proba")
            else None
        )

        # --- Build JSON response ---
        response = {
            "prediction": int(prediction),
            "prediction_label": "Diabetic" if prediction == 1 else "Non-Diabetic",
            "probability": probability
        }

        return jsonify(response)

    except Exception as e:
        return jsonify({"error": str(e)}), 500

# --- Run Flask app ---
if __name__ == "__main__":
    app.run(debug=True)
