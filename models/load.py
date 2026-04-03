import pandas as pd
import os

base_dir = os.path.dirname(os.path.dirname(__file__))
csv_path = os.path.join(base_dir, "datasets", "Training.csv")

dataset = pd.read_csv(csv_path)

print(dataset.head())
print("shape:", dataset.shape)
print("columns:", dataset.columns.tolist())