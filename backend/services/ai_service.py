import os
from dotenv import load_dotenv
from google import genai
from google.genai import types

# .env ఫైల్ నుంచి API Key చదువుతాం
load_dotenv()

API_KEY = os.getenv("GEMINI_API_KEY")

# Gemini Client తయారుచేస్తాం
client = genai.Client(api_key=API_KEY) if API_KEY else None

# AI కి ప్రశ్న పంపించే Function
def get_ai_response(message, history):

    if client is None:
        raise ValueError("Gemini API Key missing")

    # గత Conversation ను సిద్ధం చేయడం
    contents = []

    for item in history[-10:]:
        contents.append(
            types.Content(
                role=item["role"],
                parts=[types.Part.from_text(text=item["text"])]
            )
        )

    # ప్రస్తుత ప్రశ్నను జోడించడం
    contents.append(
        types.Content(
            role="user",
            parts=[types.Part.from_text(text=message)]
        )
    )

    # Gemini Model కు Request పంపడం
    response = client.models.generate_content(
        model="gemini-3.8-flash",
        contents=contents,
        config=types.GenerateContentConfig(
            system_instruction="You are a helpful AI Study Assistant. Explain concepts in simple language.",
            temperature=0.7,
            max_output_tokens=512
        )
    )

    return response.text or "Sorry, no response received."