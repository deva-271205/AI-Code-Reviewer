from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from review import review_code

app = FastAPI()

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "https://ai-code-reviewer-nine-orcin.vercel.app",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class CodeRequest(BaseModel):
    code: str


@app.get("/")
def home():
    return {
        "message": "🚀 AI Code Reviewer Backend is Running!"
    }


@app.post("/review")
def review(request: CodeRequest):
    result = review_code(request.code)

    return {
        "review": result
    }