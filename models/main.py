import pandas as pd
import os

# load datasets
sym_des = pd.read_csv(os.path.join('datasets', 'symtoms_df.csv'))
precautions = pd.read_csv(os.path.join('datasets', 'precautions_df.csv'))
workout = pd.read_csv(os.path.join('datasets', 'workout_df.csv'))
description = pd.read_csv(os.path.join('datasets', 'description.csv'))
medications = pd.read_csv(os.path.join('datasets', 'medications.csv'))
diets = pd.read_csv(os.path.join('datasets', 'diets.csv'))
print(sym_des)
print(precautions)
print(workout)
print(description)
print(medications)
print(diets)
