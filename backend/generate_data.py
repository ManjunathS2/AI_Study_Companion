import csv
import random

def determine_study_plan(energy, sleep, score, days_to_exam):

    if energy >= 4 and score >= 70 and days_to_exam > 7:
        return "Heavy Study Day"
    elif energy <= 2 or (score < 60 and days_to_exam <= 5):
        return "Revision-Only Day"
    else:
        return "Light Study Day"


data = []

data.append(["energy_level", "sleep_hours", "quiz_score", "days_to_exam", "plan_type"])

for _ in range(500):
    
    energy = random.randint(1, 5)
    sleep = random.randint(4, 10)
    quiz = random.randint(30, 100)
    exam_days = random.randint(1, 30)
    

    plan = determine_study_plan(energy, sleep, quiz, exam_days)
    
   
    data.append([energy, sleep, quiz, exam_days, plan])

with open('student_data.csv', 'w', newline='') as file:
    writer = csv.writer(file)
    writer.writerows(data)

print("Successfully generated student_data.csv with 500 records!")