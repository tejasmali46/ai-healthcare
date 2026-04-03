from flask import Flask, request, jsonify
from flask_cors import CORS
import numpy as np
import pandas as pd
import pickle
import os
import ast

app = Flask(__name__)
CORS(app)

# ─── BASE PATH ─────────────────────────────
base_dir = os.path.dirname(os.path.dirname(__file__))

# ─── LOAD DATA ─────────────────────────────
description_df = pd.read_csv(os.path.join(base_dir, "datasets", "description.csv"))
precautions_df = pd.read_csv(os.path.join(base_dir, "datasets", "precautions_df.csv"))
medications_df = pd.read_csv(os.path.join(base_dir, "datasets", "medications.csv"))
diets_df = pd.read_csv(os.path.join(base_dir, "datasets", "diets.csv"))
workout_df = pd.read_csv(os.path.join(base_dir, "datasets", "workout_df.csv"))

# ─── LOAD MODEL + ENCODER + COLUMNS ────────
model = pickle.load(open(os.path.join(base_dir, "models", "rf.pkl"), "rb"))
le = pickle.load(open(os.path.join(base_dir, "models", "label_encoder.pkl"), "rb"))
feature_names = pickle.load(open(os.path.join(base_dir, "models", "columns.pkl"), "rb"))

# ─── SMART SYMPTOM MAP ─────────────────────
symptom_map = {
    "fever": "high_fever",
    "cold": "continuous_sneezing",
    "tired": "fatigue",
    "vomit": "vomiting"
}

# ─── HELPER ────────────────────────────────
def get_details(disease):
    desc = description_df[description_df['Disease'] == disease]['Description']
    desc = desc.values[0] if not desc.empty else "No description available."

    pre = precautions_df[precautions_df['Disease'] == disease][
        ['Precaution_1', 'Precaution_2', 'Precaution_3', 'Precaution_4']
    ]
    pre = pre.values.tolist()[0] if not pre.empty else []

    med_series = medications_df[medications_df['Disease'] == disease]['Medication']
    med = []
    for m in med_series:
        try:
            med.extend(ast.literal_eval(m))
        except:
            med.append(m)

    diet_series = diets_df[diets_df['Disease'] == disease]['Diet']
    diet = []
    for d in diet_series:
        try:
            diet.extend(ast.literal_eval(d))
        except:
            diet.append(d)

    work = workout_df[workout_df['disease'] == disease]['workout'].values.tolist()

    return desc, pre, med, diet, work


# ─── IMPROVED PREDICTION ───────────────────
def predict_disease(symptoms):
    input_vector = np.zeros(len(feature_names))

    for s in symptoms:
        s = s.lower().replace(" ", "_")
        s = symptom_map.get(s, s)

        if s in feature_names:
            idx = feature_names.index(s)
            input_vector[idx] = 1

    if np.sum(input_vector) == 0:
        return None

    # 🔥 probabilities instead of single guess
    probs = model.predict_proba([input_vector])[0]

    # 🔥 top 3 predictions
    top3_idx = probs.argsort()[-3:][::-1]

    diseases = le.inverse_transform(top3_idx)
    confidence = probs[top3_idx]

    return list(zip(diseases, confidence))


# ─── ROUTES ────────────────────────────────
@app.route("/")
def home():
    return jsonify({"status": "Backend running"})

@app.route("/predict", methods=["POST"])
def predict():
    data = request.get_json()

    if not data or "symptoms" not in data:
        return jsonify({"error": "No symptoms provided"}), 400

    symptoms = data["symptoms"]

    # 🔴 enforce minimum symptoms
    if len(symptoms) < 2:
        return jsonify({"error": "Provide at least 2 symptoms"}), 400

    results = predict_disease(symptoms)

    if not results:
        return jsonify({"error": "Invalid symptoms"}), 400

    top_disease = results[0][0]

    desc, pre, med, diet, work = get_details(top_disease)

    return jsonify({
        "top_disease": top_disease,
        "predictions": [
            {"disease": d, "confidence": round(float(c), 3)}
            for d, c in results
        ],
        "description": desc,
        "precautions": [p for p in pre if p],
        "medications": med,
        "diet": diet,
        "workout": work
    })


# ─── RUN ───────────────────────────────────
if __name__ == "__main__":
    app.run(port=5000, debug=True)