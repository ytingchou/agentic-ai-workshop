# API Agent Contract

## Scope
- Work inside `apps/api` unless the task explicitly requires cross-package changes.
- Preserve stable HTTP contracts for `/health` and `/api/tasks`.

## Non-Negotiables
- Validate all user input before mutating state.
- Keep response shapes explicit and documented in `src/contracts`.
- Add or update tests when route logic changes.

## Required Checks
- `npm run -w @workshop/api lint`
- `npm run -w @workshop/api test`
