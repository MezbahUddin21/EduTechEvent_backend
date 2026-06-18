# EduTechEvent - Backend

> Standalone backend API for the EduTechEvent platform. This repository contains the NestJS API, database models, authentication, and caching layers.

## Table of contents
- Project overview
- Tech stack
- Requirements
- Environment
- Installation
- Running (development & production)
- Testing & linting
- Deployment
- Docker
- Contributing
- License & contact

## Project overview

The backend is a REST API implemented with NestJS and TypeScript. It provides endpoints for authentication, event management, categories, and registrations. The API is designed to be deployed independently from the frontend.

Base API path: `/api`

## Tech stack
- Node.js + TypeScript
- NestJS
- TypeORM + PostgreSQL
- Redis (optional; in-memory fallback available)

## Requirements
- Node.js 18+
- npm (or yarn)
- PostgreSQL 14+
- Redis 6+ (optional; recommended for production caching)

## Environment

Copy the example env and update values:

```bash
cp .env.example .env
# then edit .env
```

Important environment variables (adjust names if you customize):

- `DB_HOST` — database host (default: `localhost`)
- `DB_PORT` — database port (default: `5432`)
- `DB_USERNAME` — database user
- `DB_PASSWORD` — database password
- `DB_NAME` — database name
- `REDIS_HOST` — redis host (optional)
- `REDIS_PORT` — redis port (optional)
- `JWT_SECRET` — secret used to sign JWTs
- `JWT_EXPIRES_IN` — token expiry (e.g. `7d`)
- `PORT` — server port (default: `3001`)

## Installation

```bash
git clone <your-backend-repo-url>
cd edutechevent-backend
cp .env.example .env
npm install
```

## Running locally

Development (with ts-node):

```bash
npm run start:dev
```

Build and run production:

```bash
npm run build
npm start
```

Default scripts available (from `package.json`):

- `npm run start:dev` — start in dev mode using `ts-node`
- `npm run build` — compile TypeScript into `dist/`
- `npm start` — run compiled `dist/main`

## Database

The project uses TypeORM. For development `synchronize: true` may create tables automatically (check `src` configuration). For production, prefer migrations and managed schema updates.

## Caching

Redis is used for caching list and detail endpoints. If Redis is not available, the application falls back to an in-memory cache. Configure `REDIS_HOST` and `REDIS_PORT` in your `.env`.

## Docker (recommended minimal)

Create a `Dockerfile` and `docker-compose.yml` for production. Example (high-level):

- A production Docker image built from `dist/` (after `npm run build`)
- `docker-compose` to run `postgres` + `redis` + backend

Example quick local using PostgreSQL container:

```bash
# start postgres
docker run -d --name edb -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=edutechevent -p 5432:5432 postgres:14
cp .env.example .env
# update .env to point to Docker DB
npm install
npm run start:dev
```

## Deployment suggestions

Choose a platform that supports Node.js and Postgres (Render, Railway, Fly, Heroku, AWS, Azure). Recommended steps:

1. Add repository to platform.
2. Set environment variables in the platform's dashboard.
3. Use managed Postgres and Redis add-ons where available.
4. Use `npm run build` during the build step and `npm start` to run the app.

## Health & readiness

Add a `/health` or `/healthz` endpoint for load balancer checks if not already present.

## CI/CD

Create a pipeline to:

- run `npm ci`
- run type checking / tests (if you add tests)
- build `npm run build`
- deploy built artifact to the server/container

## Contributing

Please open issues and PRs. Follow conventional commits or your preferred commit message style. Maintain separate branches for features and fixes.

## License & contact

This repository does not include a license file by default. Add a license (MIT, Apache-2.0, etc.) as appropriate.

Maintainer: Add your name and contact info here.
