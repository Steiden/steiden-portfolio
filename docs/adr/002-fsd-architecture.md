# ADR 002: Feature-Sliced Design

- Status: Accepted
- Decision: Use FSD layers `app`, `widgets`, `features`, `entities`, `shared`.
- Context: The portfolio should remain understandable and maintainable as it grows.
- Consequences: Imports flow from upper layers to lower layers; cross-slice imports use public APIs.
