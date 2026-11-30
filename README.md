# Interview Trainer

A full-stack learning project for practising technical interview questions. Choose a technology and topic, answer questions, reveal explanations, and assess your understanding.

The project is under active development.

## Features

- Eight technologies: JavaScript, TypeScript, React, HTML, CSS, Node.js, SQL, and Python.
- Topics loaded from PostgreSQL for the selected technology.
- Questions filtered by technology and topic on the server.
- Answer explanations and self-assessment: Good, Partially, or Bad.
- Previous/next navigation and a session results summary.
- Illustrated topic cards with a responsive grid layout.

Self-assessment is manual; the application does not automatically evaluate answers.

## Tech Stack

**Frontend:** React, TypeScript, React Router, Vite, CSS Modules.

**Backend:** Node.js, Express, TypeScript.

**Database:** PostgreSQL, accessed with node-postgres (`pg`).

## How It Works

1. Select a technology.
2. Select one of its topics.
3. Start a training session.
4. Think through your answer, reveal the explanation, and rate your understanding.
5. Review your results at the end of the session.

The backend provides endpoints for technologies, topics, and questions. Question queries use SQL parameters to filter results by the selected technology and topic.

## Running Locally

Requirements: Node.js, npm, and PostgreSQL.

### Database

Create a PostgreSQL database named `interview_trainer` and configure the connection in `server/src/db.ts` for your local environment.

The application requires populated `technologies`, `topics`, and `questions` tables. Database setup and seed scripts are not currently included in the repository, so this step requires manual preparation.

### Backend

From the project root:

```bash
cd server
npm install
npm run dev
```

The API runs at `http://localhost:3001`.

### Frontend

In a separate terminal, from the project root:

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

The current configuration uses local development addresses; a hosted version requires deployment configuration.

## AI-Assisted Content

Artificial intelligence was used to generate interview questions and answer explanations, as well as illustrations for topic cards.


## Planned Improvements

- Include database setup and seed scripts.
- Improve loading, error, and empty states.
- Improve accessibility and mobile layouts.
- Deploy a live demo.
- Expand and review the question collection.