# Architecture

## Stack

- Frontend: Next.js 14 + TypeScript + Tailwind
- Backend: Fastify + TypeScript
- Data: Prisma + PostgreSQL
- Monorepo: pnpm workspace + Turborepo

## Repository Layout

```text
apps/
  web/        Next.js app
  api/        Fastify API
packages/
  shared/     shared types/utilities
docs/         project documentation
```

## Backend Design

- Route modules grouped by resource (`routes/*`)
- Input validation in `utils/validation.ts`
- Centralized error handling in `utils/errors.ts`
- Environment validation in `config/index.ts`
- Structured logging configuration in `config/logger.ts`

Request flow:

1. Request enters Fastify
2. Route handler validates payload
3. Route calls Prisma
4. Response returned in consistent envelope
5. Errors normalized by global handler

## Frontend Design

- App Router pages under `apps/web/src/app/*`
- Shared UI components in `apps/web/src/components/*`
- Root layout defines shell and navigation
- Local page state with React hooks

## Data Model

Core entities:

- Lead
- Contact
- Company
- Opportunity
- PipelineStage
- Interaction

Schema lives in `apps/api/prisma/schema.prisma`.

## Operational Notes

- Local development via `pnpm dev`
- DB runs via `docker-compose up -d`
- Type-check with `pnpm typecheck`
- Lint with `pnpm lint`
