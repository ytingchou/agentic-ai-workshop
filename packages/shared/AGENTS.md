# Shared Package Agent Contract

## Scope
- Only modify shared types, validators, and cross-app contracts in this package.
- Avoid embedding app-specific behavior (web or api) in shared modules.

## Non-Negotiables
- Preserve backward compatibility for exported types unless the task explicitly requests a breaking change.
- When changing contracts, update both `src/` and `tests/` in the same task.
- Keep runtime utilities dependency-free and deterministic.

## Expected Output
- Describe contract changes with impacted consumers (`apps/web`, `apps/api`).
- Add at least one regression test for new/changed behavior.
