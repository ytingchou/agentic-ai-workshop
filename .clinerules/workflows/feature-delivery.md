---
description: Deliver a scoped feature end-to-end with plan, implementation, tests, and docs updates.
---

# Feature Delivery Workflow

1. Clarify scope
- Restate the feature in one paragraph.
- List in-scope and out-of-scope behavior.

2. Locate impact area
- Identify affected files in `apps/web`, `apps/api`, and `packages/shared`.
- Note whether shared contracts will change.

3. Implement in slices
- Apply smallest viable change first.
- Keep commits and edits grouped by concern.

4. Validate
- Run package-level lint/tests for touched workspaces.
- Run `bash scripts/verify-lab.sh --quick` if lab docs were touched.

5. Update documentation
- Update affected lab steps and acceptance criteria.
- Add a short change note in `docs/agent-first/architecture.md` if architecture changed.

6. Final report
- Provide changed files, verification commands, and risk notes.
