# interview.py

import time
import os
from fastapi import APIRouter
from pydantic import BaseModel
from google import genai
from google.genai import types

router = APIRouter()

client = genai.Client(
    api_key=os.getenv("GOOGLE_API_KEY")
)

# In-memory session store
sessions = {}


class InterviewRequest(BaseModel):
    session_id: str
    message: str | None = ""


@router.post("/interview")
def interview(req: InterviewRequest):

    is_new = False

    if req.session_id not in sessions:
        sessions[req.session_id] = []
        is_new = True

    history = sessions[req.session_id]

    system_instruction = """
You are a professional technical interviewer.

Rules:
- If the interview has just started, ask the first interview question.
- After each candidate answer:
  - give a short evaluation with a score out of 10
  - give one short improvement hint
- Then ask exactly one follow-up question.
- Ask only one question at a time.
- Maintain an interviewer tone.
"""

    contents = []

    # system prompt
    contents.append({
        "role": "user",
        "parts": [{"text": system_instruction}]
    })

    # previous turns
    for turn in history:
        contents.append({
            "role": "user",
            "parts": [{"text": turn["user"]}]
        })
        contents.append({
            "role": "model",
            "parts": [{"text": turn["bot"]}]
        })

    # -------- IMPORTANT PART --------
    if is_new:
        # force the model to start the interview
        contents.append({
            "role": "user",
            "parts": [{"text": "Please start the interview by asking the first question."}]
        })
    else:
        contents.append({
            "role": "user",
            "parts": [{"text": req.message or ""}]
        })
    # --------------------------------

    for attempt in range(3):
        try:
            response = client.models.generate_content(
                model="gemini-3-flash-preview",
                contents=contents,
                config=types.GenerateContentConfig(
                    temperature=0.7
                )
            )

            bot_reply = response.text or ""

            # Only store user answer when it is not the first auto-start
            if not is_new:
                history.append({
                    "user": req.message,
                    "bot": bot_reply
                })
            else:
                # store a fake first turn so conversation continues
                history.append({
                    "user": "",
                    "bot": bot_reply
                })

            return {"answer": bot_reply}

        except Exception as e:
            print("Gemini error:", e)
            if attempt == 2:
                raise e
            time.sleep(2)




