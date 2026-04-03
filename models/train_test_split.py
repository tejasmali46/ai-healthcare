import os
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder

# load dataset
csv_path = os.path.join(os.path.dirname(os.path.dirname(__file__)), "datasets", "Training.csv")
datasets = pd.read_csv(csv_path)

# separate features and target
X = datasets.drop('prognosis', axis=1)
y = datasets['prognosis']

# encoding prognosis
to_encode = LabelEncoder()
y_encoded = to_encode.fit_transform(y)

# perform split
X_train, X_test, y_train, y_test = train_test_split(
    X, y_encoded, test_size=0.3, random_state=20
)

# print shapes for confirmation
print(X)
print(y)
print("X_train", X_train.shape)
print("X_test", X_test.shape)
print("y_train", y_train.shape)
print("y_test", y_test.shape)