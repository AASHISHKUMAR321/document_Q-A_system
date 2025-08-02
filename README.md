# Document Q&A System

A monorepo project that builds a document Q&A system with Google Drive integration and AI-powered answers.

## Project Structure

This project is organized as a monorepo using npm workspaces and Turborepo:

```
document_qa/
├── packages/
│   ├── api/         # Express backend
│   ├── web/         # React frontend
│   └── shared/      # Shared types and utilities
├── package.json     # Root package.json
├── tsconfig.json    # Base TypeScript configuration
└── turbo.json       # Turborepo configuration
```

## Features (Planned)

- Connect to Google Drive and download text files
- Store document chunks in Qdrant with embeddings
- Build a basic chat interface that can answer questions about the documents
- Use AI SDK for LLM interactions
- Create at least one MCP server tool

## Tech Stack

- **Frontend**: React with TypeScript
- **Backend**: Express with TypeScript
- **Vector Database**: Qdrant
- **AI**: Vercel AI SDK
- **Build System**: Turborepo

## Getting Started

### Prerequisites

- Node.js (v16+)
- npm (v7+)

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Start the development servers:

```bash
npm run dev
```

This will start both the frontend and backend in development mode.

## Development

- Frontend: http://localhost:3000
- Backend: http://localhost:3001

## License

ISC
# document_Q-A_system
