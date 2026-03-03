---
name: feature-slicing-planner
description: Plan agent-first implementation slices for product features in this monorepo. Use when a request needs decomposition into scoped milestones, dependency mapping, acceptance criteria, and risk-managed delivery sequencing.
---

# Feature Slicing Planner

## Output Contract
- Produce 3-6 delivery slices.
- For each slice include:
  - Goal
  - Files likely touched
  - Risks
  - Acceptance criteria
  - Verification command

## Planning Workflow
1. Reframe the request in one paragraph.
2. List modules touched (`apps/web`, `apps/api`, `packages/shared`, docs/labs).
3. Propose slice order from low-risk to high-risk.
4. Attach one explicit rollback strategy for the highest-risk slice.

## Constraints
- Keep each slice independently testable.
- Avoid introducing new dependencies unless explicitly requested.
- Respect existing contracts before proposing breaking changes.
