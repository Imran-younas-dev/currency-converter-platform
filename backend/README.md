# Backend

NestJS API for the Currency Converter Platform.

## Scripts

| Command | Description |
| --- | --- |
| `npm run start:dev` | Start the API in watch mode |
| `npm run build` | Compile TypeScript to `dist/` |
| `npm run start:prod` | Run the compiled API |
| `npm run lint` | Run ESLint with auto-fix |
| `npm run test` | Run unit tests |
| `npm run test:e2e` | Run end-to-end tests |

## Environment

Copy `.env.example` to `.env` before running locally.

Required variables:

- `PORT`
- `NODE_ENV`
- `CORS_ORIGINS`
- `FREE_CURRENCY_API_KEY`
- `FREE_CURRENCY_API_URL`
