# Architecture

## Layers

The codebase uses Feature-Sliced Design with the following layers:

1. `app` — framework integration, routes, layouts and providers.
2. `widgets` — composed page sections.
3. `features` — user-facing actions.
4. `entities` — business/domain entities.
5. `shared` — infrastructure and reusable primitives.

## Import rules

- A slice may import from lower layers only.
- Slices on the same layer must not import each other directly.
- External imports from a slice go through its public API (`index.ts`).
- `shared` must not depend on domain-specific slices.
- Next.js route files should compose widgets and call framework APIs; business logic belongs lower in the tree.

## Next.js integration

`src/app` is the App Router directory. It is intentionally kept separate from FSD slices. Route pages compose widgets; they should not become containers for domain logic.

## Rendering

Use Server Components by default. Add `"use client"` only for components that need browser APIs, state, effects or event handlers.

## Data

No database is used in the MVP. Static typed TypeScript modules are the source of truth for portfolio content.
