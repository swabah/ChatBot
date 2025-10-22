# Chatbot Application

A conversational AI chatbot powered by OpenAI.

## Setup

1. Install dependencies:

```bash
bun install
```

2. Configure environment variables:

```bash
cd packages/server
cp .env.example .env
# Add your OPENAI_API_KEY to .env
```

3. Run the application:

```bash
bun run dev
```

The client will run on http://localhost:5173 and the server on http://localhost:3000.

## Tech Stack

- **Frontend**: React, TypeScript, Vite, TailwindCSS
- **Backend**: Bun, Express, OpenAI API
- **Build Tool**: Bun, Vite
