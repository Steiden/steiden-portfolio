# ADR 001: Next.js App Router

- Status: Accepted
- Decision: Use the Next.js App Router.
- Context: The project needs static rendering, localized routes, metadata and a clear separation between routing and UI composition.
- Consequences: Route files live in `src/app`; reusable application composition lives in FSD widgets.
