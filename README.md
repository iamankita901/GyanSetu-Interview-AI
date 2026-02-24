# AI Interview Bot

Monorepo for an interview preparation app with:

- `backend/` - FastAPI API that generates interview questions/evaluation using Gemini
- `frontend/interview-bot-frontend/` - React + Vite web app (onboarding, mock interview chat, courses)

## Project Structure

```text
ai-interview-bot/
  backend/
    api/
    main.py
    gemini_client.py
  frontend/
    interview-bot-frontend/
```

## Prerequisites

- Python 3.10+ (recommended)
- Node.js 18+ and npm
- Google Gemini API key

## Backend Setup (FastAPI)

From repo root:

```bash
cd backend
python -m venv .venv
```

Activate virtual environment:

- Windows PowerShell:

```bash
.venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install fastapi uvicorn google-genai pydantic
```

Set API key:

- Windows PowerShell:

```bash
$env:GOOGLE_API_KEY="your_api_key_here"
```

Run server:

```bash
uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

API endpoint used by frontend:

- `POST http://127.0.0.1:8000/api/interview`

## Frontend Setup (React + Vite)

From repo root:

```bash
cd frontend/interview-bot-frontend
npm install
npm run dev
```

Default dev URL:

- `http://localhost:5173`

## Run the Full App

1. Start backend on `127.0.0.1:8000`.
2. Start frontend on `localhost:5173`.
3. Open frontend URL and begin interview flow.

## Frontend Scripts

Inside `frontend/interview-bot-frontend`:

- `npm run dev` - start development server
- `npm run build` - production build
- `npm run preview` - preview production build
- `npm run lint` - lint code

## Notes

- CORS in backend currently allows `http://localhost:5173`.
- Course content is currently static in:
  - `frontend/interview-bot-frontend/src/data/courseLibrary.js`
