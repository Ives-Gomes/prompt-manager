# Repository Guidelines

## Project Overview

This is a Next.js app using the App Router, React 19, TypeScript, Tailwind CSS 4, and Prisma with PostgreSQL. The main application code lives under `src/app`, shared code under `src/lib`, and Prisma schema/migrations under `prisma`.

## Common Commands

- `pnpm dev` - start the Next.js development server.
- `pnpm build` - build the app.
- `pnpm lint` - run ESLint.
- `pnpm prisma generate` - regenerate the Prisma client after schema changes.
- `pnpm prisma migrate dev` - create/apply a local development migration.

Note: `lefthook.yml` currently references `pnpm format`, `pnpm typecheck`, and `pnpm test:covarage`, but those scripts are not defined in `package.json`.

## Code Style

- Prefer TypeScript and the existing `@/*` path alias for imports from `src`.
- Keep App Router routes and layouts in `src/app`.
- Keep server/database helpers in `src/lib`.
- Use Tailwind utility classes for styling, consistent with the current app.
- Preserve existing user edits in a dirty worktree; do not revert unrelated changes.

## Data Layer

- Prisma schema is in `prisma/schema.prisma`.
- The generated Prisma client is configured to output to `src/generated/prisma`.
- The shared Prisma client helper is `src/lib/prisma.ts`.
- PostgreSQL can be run through `docker-compose.yml`; it expects database values from environment variables.

## Verification

Before handing off changes, run the most relevant checks available for the touched area. For general app changes, prefer:

```bash
pnpm lint
pnpm build
```

If Prisma schema changes are made, also run Prisma generation and the relevant migration command.
