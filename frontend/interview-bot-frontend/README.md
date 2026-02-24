# Interview Bot Frontend

Frontend for the AI Interview Bot built with React + Vite.

## Features

- Student onboarding profile form (name, gender, year, focus area, target role, goal, avatar)
- Interview flow with:
  - start panel (difficulty + topic)
  - AI chat panel
  - evaluation/question response rendering
- Courses section in dashboard:
  - category filter (DSA, HR, Java, Web Dev, System Design)
  - YouTube video/playlist cards with thumbnail, title, and channel
- Modern glass UI with warm student-friendly theme
- Responsive layout for desktop and mobile

## Tech Stack

- React 19
- Vite 7
- ESLint 9

## Project Structure

```text
src/
  components/
    courses/
    interview/
    layout/
    onboarding/
  context/
  data/
  pages/
  styles/
```

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Start development server:

```bash
npm run dev
```

3. Open the local URL shown in terminal (usually `http://localhost:5173`).

## Available Scripts

- `npm run dev` - start local dev server
- `npm run build` - create production build
- `npm run preview` - preview production build locally
- `npm run lint` - run ESLint

## Backend API Expectation

The chat panel sends requests to:

- `POST http://127.0.0.1:8000/api/interview`

Payload:

```json
{
  "session_id": "uuid",
  "message": "user message"
}
```

## Notes

- Courses are currently static and defined in `src/data/courseLibrary.js`.
- You can replace URLs/thumbnails there to customize learning resources.
