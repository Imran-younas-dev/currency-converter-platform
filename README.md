# Currency Converter Platform

Full-stack currency converter platform maintained as two independent applications in one repository:

- **frontend** — Next.js (App Router) + React + TypeScript + Bootstrap
- **backend** — NestJS + TypeScript + ConfigModule

This repository currently provides production-ready architecture scaffolding. Currency conversion business logic will be implemented in a later iteration.

---

## Architecture

```
Browser (Next.js)
    │
    │  HTTP (NEXT_PUBLIC_API_URL)
    ▼
NestJS API
    │
    │  (future) Free Currency API
    ▼
External exchange-rate provider
```

Responsibilities are intentionally separated:

| Layer | Responsibility |
| --- | --- |
| Frontend | UI, client-side state, API service layer |
| Backend | HTTP API, configuration, validation, external API access |
| Environment config | Secrets and environment-specific values |

---

## Repository structure

```
currency-converter-platform/
├── frontend/
│   ├── app/                 # Next.js App Router entrypoints
│   ├── components/          # Reusable UI components
│   ├── constants/           # Shared constants and env-backed values
│   ├── hooks/               # Shared React hooks
│   ├── lib/                 # Shared library helpers
│   ├── services/            # API service layer
│   ├── styles/              # Global styles
│   ├── types/               # Shared TypeScript types
│   ├── utils/               # Pure helpers (errors, formatting, etc.)
│   └── .env.local.example
├── backend/
│   ├── src/
│   │   ├── common/          # Filters, interfaces, shared utilities
│   │   ├── config/          # ConfigModule loaders and env validation
│   │   ├── modules/
│   │   │   ├── currency/    # Currency module scaffolding
│   │   │   └── health/      # Health check module
│   │   ├── app.module.ts
│   │   └── main.ts
│   └── .env.example
├── package.json             # Root orchestration scripts
└── README.md
```

---

## Prerequisites

- Node.js 20+ recommended
- npm 10+

---

## Setup

### 1. Install dependencies

From the repository root:

```bash
npm run install:all
```

Or install each package independently:

```bash
npm install
npm install --prefix frontend
npm install --prefix backend
```

### 2. Configure environment variables

**Backend**

```bash
cp backend/.env.example backend/.env
```

**Frontend**

```bash
cp frontend/.env.local.example frontend/.env.local
```

### 3. Run the applications

Run both apps together:

```bash
npm run dev
```

Or run them separately:

```bash
npm run backend
npm run frontend
```

Default local URLs:

- Frontend: http://localhost:3000
- Backend: http://localhost:5000
- Health check: http://localhost:5000/health

---

## Environment variables

### Frontend (`frontend/.env.local`)

| Variable | Description | Example |
| --- | --- | --- |
| `NEXT_PUBLIC_API_URL` | NestJS API base URL | `http://localhost:5000` |

### Backend (`backend/.env`)

| Variable | Description | Example |
| --- | --- | --- |
| `PORT` | API port | `5000` |
| `NODE_ENV` | Runtime environment | `development` |
| `CORS_ORIGINS` | Allowed CORS origins (comma-separated) | `http://localhost:3000` |
| `FREE_CURRENCY_API_KEY` | External provider API key | `your_api_key_here` |
| `FREE_CURRENCY_API_URL` | External provider base URL | `https://api.freecurrencyapi.com/v1` |

Secrets must never be committed. Only `.env.example` / `.env.local.example` files are tracked.

---

## Available scripts (root)

| Script | Description |
| --- | --- |
| `npm run install:all` | Install root, frontend, and backend dependencies |
| `npm run dev` | Run backend and frontend concurrently |
| `npm run frontend` | Start Next.js in development mode |
| `npm run backend` | Start NestJS in watch mode |
| `npm run build` | Build both applications |
| `npm run build:frontend` | Build the frontend only |
| `npm run build:backend` | Build the backend only |
| `npm run lint` | Lint both applications |
| `npm run format` | Format the repository with Prettier |
| `npm run format:check` | Check Prettier formatting |

---

## Engineering standards

- Separation of concerns between UI, API, config, and shared utilities
- Feature modules on the backend (`health`, `currency`)
- Empty API service layer on the frontend ready for endpoint methods
- Global NestJS validation pipe and HTTP exception filter
- Strict TypeScript settings where practical
- ESLint + Prettier for consistent formatting
- Path aliases on the frontend (`@/...`)
- Bootstrap for global layout styling

---

## Current API surface

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/health` | Service health check |
| `GET` | `/currency/currencies` | Supported currencies |
| `GET` | `/currency/convert` | Latest-rate conversion (`baseCurrency`, `targetCurrency`, `amount`) |
| `GET` | `/currency/historical` | Historical-rate conversion (`baseCurrency`, `targetCurrency`, `amount`, `date`) |

---

## Author

**Imran Younas**

---

## License

UNLICENSED — created for demonstration and assessment purposes.
