# Web Agent Contract

## Scope
- Work in `apps/web` for UI logic, rendering, and presentation formatting.
- Keep business rules in shared/api layers when possible.

## Non-Negotiables
- Preserve deterministic rendering for workshop demos.
- Keep output readable on both terminal and browser-like contexts.
- Include tests for formatter behavior.

## Required Checks
- `npm run -w @workshop/web lint`
- `npm run -w @workshop/web test`
