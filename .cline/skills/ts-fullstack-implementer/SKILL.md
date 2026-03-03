---
name: ts-fullstack-implementer
description: Implement TypeScript changes across web/api/shared packages in this workshop monorepo. Use when requests require cross-layer code updates with consistent contracts, strict typing, and coherent runtime behavior.
---

# TS Fullstack Implementer

## Implementation Rules
- Start from shared contracts when data shape changes are involved.
- Apply API behavior updates before UI rendering assumptions.
- Keep functions small and composable.
- Add tests for new or changed behavior in each touched package.

## Sequence
1. Update shared types/utilities if required.
2. Update API routes/services.
3. Update web render/formatting logic.
4. Run package-level lint/tests.

## Completion Checklist
- Type checks pass in touched packages.
- Tests pass in touched packages.
- No unresolved TODO comments are introduced.
