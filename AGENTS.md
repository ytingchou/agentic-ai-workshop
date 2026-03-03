# AGENTS Contract For This Workshop

## Mission
- Deliver production-grade changes through an agent-first workflow.
- Prefer small, testable increments over large speculative rewrites.

## Default Working Rules
- Read related files before editing.
- State assumptions explicitly when requirements are ambiguous.
- Keep changes scoped to the task and avoid opportunistic rewrites.
- Always update tests when behavior changes.
- Prefer TypeScript and strict typing for all app/package changes.

## Command And Safety Policy
- Never run destructive commands (`rm -rf`, force resets) without explicit user instruction.
- Validate with workspace scripts before marking work complete.
- If a risky operation is required, explain risk and provide rollback steps.

## Reporting Format
- Summarize: what changed, why, and where.
- List verification commands executed and outcomes.
- List known risks or follow-up tasks if work is intentionally partial.

## Monorepo Boundaries
- `apps/web`: presentation and UX formatting.
- `apps/api`: HTTP interfaces and service behavior.
- `packages/shared`: reusable contracts and pure utilities.
- Cross-boundary changes must preserve shared contracts.
