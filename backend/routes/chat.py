from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Literal
from services.ai_service import get_ai_response

router = APIRouter()

# Message Structure
class ChatMessage(BaseModel):
    role: Literal["user", "model"]
    text: str

# User Request Structure
class ChatRequest(BaseModel):
    message: str
    history: list[ChatMessage] = []

# Chat API
@router.post("/chat")
def chat(request: ChatRequest):

    try:
        history = [
            item.model_dump()
            for item in request.history
        ]

        answer = get_ai_response(
            request.message,
            history
        )

        return {"answer": answer}

    except Exception:
        raise HTTPException(
            status_code=500,
            detail="AI response failed. Check API key and server logs."
        )