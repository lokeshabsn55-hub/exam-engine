from fastapi import FastAPI
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel

app = FastAPI()
app.mount("/static", StaticFiles(directory="static"), name="static")

questions =[
    {"id": 1,
    "text": "What is the SI unit of force?",
    "options": ["Joule", "Newton", "Watt", "Pascal"]
    },

    {"id":2,
    "text": "What is the SI unit of energy?",
    "options":["Joule", "Newton", "Watt", "Pascal"]
    },
    {"id":3,
    "text": "What is the SI unit of Power?",
    "options":["Joule", "Newton", "Watt", "Pascal"] 
    },
]   

ANSWER_KEY = {1:"Newton" , 2:"Joule", 3:"Watt"}

class Submission(BaseModel):
    answers: dict[int ,str]

@app.get("/test")
def get_test():
    return questions

@app.post("/submit")
def submit_test(submission : Submission):
    correct=0
    wrong=0
    skipped=0
    score=0
    for question_id , correct_answer in ANSWER_KEY.items():
        choice = submission.answers.get(question_id , "")
        if choice == correct_answer:
            score = score + 4
            correct = correct + 1
        elif choice != "":
            score = score - 1
            wrong = wrong + 1
        else:
            skipped = skipped + 1
    return {"score":score , "out_of":len(ANSWER_KEY) * 4 , "correct" : correct , "wrong" : wrong , "skipped" :skipped }

@app.get("/")
def home():
    return FileResponse("index.html")

