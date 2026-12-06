from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes.chat import router

app = FastAPI(title="AI Study Assistant")

# Frontend నుంచి వచ్చే Requests అనుమతించడం
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Chat Routes Connect చేయడం
app.include_router(router, prefix="/api")

@app.get("/")
def home():
    return {"message": "AI Study Assistant Backend Running"}