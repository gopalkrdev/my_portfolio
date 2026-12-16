# Gopal Kumar — Full-Stack Developer Portfolio

A modern, interactive personal portfolio built with **React, TypeScript, Vite, Three.js, Framer Motion, and an Express.js backend**. Designed for technical recruiters, engineering managers, and collaborators.

## Key Features

- **Interactive Dotted Portrait**: Signature 2D HTML5 Canvas dotted/halftone portrait with medium-slow assembly animation and cursor physics.
- **30-Second Recruiter Brief**: Role-fit lens switcher (`Full-Stack / Backend`, `Cybersecurity`, `AI / ML & Problem Solving`), copyable team summary, and print-ready PDF brief.
- **AI Portfolio Assistant & Voice Intro**: Web Speech API voice narration (`speechSynthesis` / `SpeechRecognition`) paired with a backend-grounded Q&A assistant (`/api/ai/chat`).
- **Command Palette (`Ctrl+K` / `⌘K`)**: Instant navigation across sections, project case studies, and quick actions.
- **Project Case Studies**: Detailed 11-section breakdowns for `PassiveShield`, `PaperVault`, `TechPath B.Tech`, `SARvatra`, `C++ DSA Practice Repository`, `CyberKavach`, and `Zero Trace`.
- **Express Backend API (`server/index.js`)**:
  - `GET /api/health` — Service health check
  - `POST /api/contact` — Validated contact form persistence
  - `POST /api/ai/chat` — Grounded portfolio Q&A (with optional `GEMINI_API_KEY`)
  - `GET /api/analytics` & `POST /api/analytics/visit` — Visit counter

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the Express backend (port 5000)
npm run server

# 3. Start the Vite frontend (port 5173)
npm run dev
```

### Production Build & Single-Server Start

```bash
npm run build
npm start
```

## Contact

- **Email**: gopalkumar977156@gmail.com
- **GitHub**: [github.com/gopalkrdev](https://github.com/gopalkrdev)
- **LinkedIn**: [linkedin.com/in/gopal-kumar01](https://www.linkedin.com/in/gopal-kumar01/)
