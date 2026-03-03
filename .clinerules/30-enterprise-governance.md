# Enterprise Governance Rules (Optional Track)

- Treat any production-impacting change as high risk until proven otherwise.
- Require explicit acceptance criteria and rollback strategy before implementation.
- Require evidence commands for all claims (lint, test, verification scripts).
- Do not weaken safety hooks to pass a task quickly.
- For contract changes, include consumer impact analysis (`apps/web`, `apps/api`, external clients).
- For release tasks, use `/release-checklist.md` and `/change-control-gate.md`.
