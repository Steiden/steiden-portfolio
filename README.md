# Steiden Portfolio

Personal developer portfolio and résumé website built with Next.js, TypeScript and Feature-Sliced Design.

## Requirements

- Node.js 20.9 or newer
- pnpm
- Git

## Getting started

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). The root route redirects to a locale-prefixed route (`/ru` or `/en`).

## Scripts

| Command          | Description                |
| ---------------- | -------------------------- |
| `pnpm dev`       | Start development server   |
| `pnpm build`     | Create production build    |
| `pnpm start`     | Start production server    |
| `pnpm lint`      | Run ESLint                 |
| `pnpm typecheck` | Run TypeScript checks      |
| `pnpm format`    | Format files with Prettier |
| `pnpm test`      | Run Vitest                 |
| `pnpm test:e2e`  | Run Playwright             |

## Architecture

The project follows Feature-Sliced Design:

- `app` — Next.js routing, layouts and providers
- `widgets` — large page sections
- `features` — user interactions
- `entities` — domain models
- `shared` — reusable UI, utilities, types and configuration

Cross-slice imports must use public APIs (`index.ts`). Keep dependencies directed from upper layers to lower layers.

## Internationalization

- Supported locales: Russian (`ru`) and English (`en`)
- Default locale: `ru`
- URL strategy: always-prefixed (`/ru`, `/en`)
- Translation dictionaries: `messages/ru.json`, `messages/en.json`
- Routing and request configuration: `src/shared/config/i18n`

The `next-intl` proxy handles locale negotiation and locale cookies.

## Content

Interface copy and localized portfolio content belong in `messages/ru.json` and `messages/en.json`. Project records use typed modules under `src/entities/project/model/data/`.

## Environment

See `.env.example`. Do not commit `.env.local` or secrets.

## Deployment

Deploy the repository to Vercel. Configure `NEXT_PUBLIC_SITE_URL` with the production origin, then connect the custom domain in Vercel project settings.

## Current scope

The portfolio is implemented in Russian and English: Hero, Projects, About, Skills, Experience, Contact, and Footer, plus localized case-study pages for Tepay and Machinestore. The layout includes responsive navigation, theme and language controls, localized metadata, sitemap, robots rules, and a custom 404 page. Project screenshots are optional: add files under `public/images/projects/` and set their paths in `src/entities/project/model/data/images.ts`.
