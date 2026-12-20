# FireSafe Mysuru

An educational fire-safety awareness web app built with React, Vite, Tailwind CSS, React Router, Express and an optional Google Gemini integration.

## Features
- Responsive dashboard and navigation
- Fire-safety learning modules
- Interactive quiz with score tracking
- Building preparedness self-assessment
- AI safety assistant endpoint (works with Gemini when configured)
- Emergency guidance and contact information
- React Context API and browser-local progress storage
- Express REST endpoints with loading/error handling


## Requirements
- Node.js 18+
- npm

## Run locally
From this folder:

```bash
npm run install:all
```

Create `server/.env` by copying `server/.env.example` and add your Gemini API key if you want AI responses:

```env
PORT=5000
GEMINI_API_KEY=your_key_here
```

Start both apps:

```bash
npm run dev
```

Open http://localhost:5173

The frontend expects the API at http://localhost:5000. If Gemini is not configured, the AI page displays a safe fallback response.

## Build
```bash
npm run build
```

## Main structure
- `client/src/components` reusable UI components
- `client/src/pages` routed screens
- `client/src/context` global progress state
- `client/src/services` API functions
- `server` Express API and Gemini integration

## API routes
- `GET /api/health`
- `GET /api/lessons`
- `POST /api/quiz`
- `GET /api/progress`
- `POST /api/assessment`
- `POST /api/ai/ask`

## Deployment notes
Deploy the client and server separately. Set the frontend environment variable `VITE_API_URL` to your deployed API URL. Set `GEMINI_API_KEY` only in the server's environment settings. Never commit API keys.
