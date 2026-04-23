# Smart Coding Assistant

A MERN-stack coding assistant that understands a code snippet or project context, detects likely issues, suggests fixes, and can generate an AI-powered "Fix my bug" response using your OpenAI API key.

## Features

- React frontend for bug reports, code context, and AI fix generation
- Express + MongoDB backend for session history
- OpenAI integration for issue analysis and fix suggestions
- Heuristic analyzer so the app stays useful even before the AI call runs
- "Auto-edit preview" response format for showing suggested file changes

## Stack

- MongoDB + Mongoose
- Express
- React + Vite
- Node.js
- OpenAI API

## Project Structure

```text
smart-coding-assistant/
  client/
  server/
```

## Setup

1. Install dependencies:

   ```bash
   npm run install:all
   ```

2. Create environment files:

   ```bash
   cp server/.env.example server/.env
   cp client/.env.example client/.env
   ```

3. Fill in:

- `OPENAI_API_KEY`
- `MONGODB_URI`
- `CLIENT_URL`

4. Start both apps:

   ```bash
   npm run dev
   ```

## Scripts

- `npm run dev` starts client and server together
- `npm run server` starts the backend only
- `npm run client` starts the frontend only
- `npm run build` builds the frontend

## API

### `POST /api/assistant/analyze`

Request:

```json
{
  "projectName": "Buggy Todo App",
  "bugDescription": "Submit button does nothing",
  "codeContext": "function handleSubmit() { ... }",
  "stack": "MERN"
}
```

### `POST /api/assistant/fix`

Request:

```json
{
  "projectName": "Buggy Todo App",
  "bugDescription": "Cannot save new task",
  "codeContext": "const submitTask = async () => ...",
  "expectedOutcome": "Task should persist and appear in the list"
}
```

## Notes

- The backend asks OpenAI for structured JSON output.
- Sessions are stored in MongoDB so you can extend this into a multi-project assistant later.
- If OpenAI is unavailable, heuristic suggestions still appear.
