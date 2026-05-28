import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier
import joblib


print("Loading data...")
df = pd.read_csv('student_data.csv')

X = df[['energy_level', 'sleep_hours', 'quiz_score', 'days_to_exam']]
y = df['plan_type']

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

print("Training the Decision Tree...")
model = DecisionTreeClassifier()

model.fit(X_train, y_train)

accuracy = model.score(X_test, y_test)
print(f"Model trained successfully! Accuracy: {accuracy * 100:.2f}%")

joblib.dump(model, 'study_model.pkl')
print("Model saved as 'study_model.pkl'!")