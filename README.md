# Job Description Insight

A productivity tool that analyzes job descriptions — extracting word count, reading time, top keywords, and a suggested title.

## Requirements

| Tool    | Version |
|---------|---------|
| Node.js |   22.x  |
|   npm   |   10.x  |

Verify with:
```bash
node -v && npm -v
```

## Project Structure

```
job-description-insight/
├── apps/
│   ├── web/        # Next.js frontend
│   └── api/        # Express backend
└── packages/
    └── shared/
```

## Getting Started

Install all dependencies from the **root** (this installs everything across all workspaces):

```bash
npm install
```

## Running the App

Start both frontend and backend in parallel:

```bash
npm run dev
```

Or run them separately:

```bash
# Frontend only (http://localhost:3000)
npm run dev:web

# Backend only (http://localhost:4000)
npm run dev:api
```

## Running E2E Tests

```bash
cd apps/web
npm run test:e2e
```

> Make sure both servers are running before launching tests.