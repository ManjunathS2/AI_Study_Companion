import sqlite3
import joblib
from flask import Flask, jsonify, request
from flask_cors import CORS  

def init_db():
    
    conn = sqlite3.connect('database.db')
  
    conn.execute('''
        CREATE TABLE IF NOT EXISTS history (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            energy_level INTEGER,
            sleep_hours INTEGER,
            quiz_score INTEGER,
            plan_type TEXT
        )
    ''')
  
    cursor = conn.cursor()
    cursor.execute('SELECT COUNT(*) FROM history')
    if cursor.fetchone()[0] == 0:
        conn.execute('''
            INSERT INTO history (energy_level, sleep_hours, quiz_score, plan_type) 
            VALUES (?, ?, ?, ?)
        ''', (4, 7, 85, 'Heavy Study Day'))
        conn.commit()
        
    conn.close()

init_db()
app = Flask(__name__)

CORS(app)  
print("Loading AI Model...")
model = joblib.load('study_model.pkl')

@app.route('/api/test', methods=['GET'])
def test_api():
    
    mock_prediction = {
        "status": "success",
        "energy_level_received": "High",
        "recommended_plan": "Heavy Study Day",
        "tasks": [
            "Learn new DBMS topic: Normalization",
            "Solve 10 DSA questions"
        ]
    }
    
    return jsonify(mock_prediction)

@app.route('/api/history', methods=['GET'])
def get_history():
    conn = sqlite3.connect('database.db')
    conn.row_factory = sqlite3.Row 
    
    rows = conn.execute('SELECT * FROM history').fetchall()
    conn.close()
    
    history_list = [dict(row) for row in rows]
    
    return jsonify(history_list)

@app.route('/api/predict', methods=['POST'])
def predict_plan():
    incoming_data = request.json
    
    energy = incoming_data.get('energy_level')
    sleep = incoming_data.get('sleep_hours')
    score = incoming_data.get('quiz_score')
    days = incoming_data.get('days_to_exam')
    
 
    prediction = model.predict([[energy, sleep, score, days]])
    

    recommended_plan = prediction[0]
 
    conn = sqlite3.connect('database.db')
    conn.execute('''
        INSERT INTO history (energy_level, sleep_hours, quiz_score, plan_type) 
        VALUES (?, ?, ?, ?)
    ''', (energy, sleep, score, recommended_plan))
    conn.commit()
    conn.close()
 
    return jsonify({
        "status": "success",
        "inputs_received": incoming_data,
        "ai_recommendation": recommended_plan
    })

@app.route('/')
def home():
    return {"message": "Hello World! The AI Study Companion backend is alive!"}



if __name__ == '__main__':
    app.run(debug=True, port=5000)

