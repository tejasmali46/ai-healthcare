import os
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score
from sklearn.preprocessing import LabelEncoder
from sklearn.model_selection import train_test_split
from sklearn.utils import shuffle
import pickle

# ─── BASE PATH ─────────────────────────────────────────
base_dir = os.path.dirname(os.path.dirname(__file__))

# ─── LOAD DATASET ──────────────────────────────────────
csv_path = os.path.join(base_dir, "datasets", "Training.csv")
datasets = pd.read_csv(csv_path)

# ─── SHUFFLE DATA (IMPORTANT) ──────────────────────────
datasets = shuffle(datasets, random_state=42)

# ─── SPLIT FEATURES & TARGET ───────────────────────────
X = datasets.drop('prognosis', axis=1)
y = datasets['prognosis']

print("Dataset shape:", X.shape)

# ─── ENCODE TARGET ─────────────────────────────────────
le = LabelEncoder()
y_encoded = le.fit_transform(y)

# ─── TRAIN TEST SPLIT ──────────────────────────────────
X_train, X_test, y_train, y_test = train_test_split(
    X, y_encoded, test_size=0.2, random_state=42
)

# ─── TRAIN MODEL (IMPROVED) ────────────────────────────
rf = RandomForestClassifier(
    n_estimators=300,
    max_depth=25,
    random_state=42
)

rf.fit(X_train, y_train)

# ─── CHECK ACCURACY ────────────────────────────────────
ypred = rf.predict(X_test)
print("Accuracy:", accuracy_score(y_test, ypred))

# ─── SAVE MODEL ────────────────────────────────────────
model_path = os.path.join(base_dir, "models", "rf.pkl")
pickle.dump(rf, open(model_path, 'wb'))

# ─── SAVE FEATURE COLUMNS ──────────────────────────────
columns_path = os.path.join(base_dir, "models", "columns.pkl")
pickle.dump(X.columns.tolist(), open(columns_path, 'wb'))

# ─── SAVE LABEL ENCODER ────────────────────────────────
encoder_path = os.path.join(base_dir, "models", "label_encoder.pkl")
pickle.dump(le, open(encoder_path, 'wb'))

print("Model, columns, and label encoder saved successfully ✅")