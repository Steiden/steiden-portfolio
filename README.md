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

Interface translations belong in `messages/*.json`. Portfolio content (projects, skills and experience) belongs in typed TypeScript data modules under the corresponding `entities` slices.

## Environment

See `.env.example`. Do not commit `.env.local` or secrets.

## Deployment

Deploy the repository to Vercel. Configure `NEXT_PUBLIC_SITE_URL` with the production origin, then connect the custom domain in Vercel project settings.

## Current scope

The initial design foundation, localized Hero, responsive Header, and Projects section are implemented. Project content is stored in typed locale-specific data modules under `src/entities/project/model/data/`. Add screenshots under `public/images/projects/` and set each project's image path once in `src/entities/project/model/data/images.ts`. About, Skills, Experience, Contact, and detailed project pages will be implemented in subsequent iterations. GitHub Actions validates formatting, linting, TypeScript, unit tests, the production build, and localized production routes.
