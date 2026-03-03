---
description: Triage and fix a bug with reproducible steps and regression protection.
---

# Bug Triage Workflow

1. Reproduce
- Capture failing behavior and exact command or request payload.

2. Narrow down
- Identify candidate files and add temporary logging/assertions if needed.

3. Fix minimally
- Apply a targeted patch that addresses root cause.
- Avoid unrelated refactoring.

4. Protect against regressions
- Add a failing test first when practical, then make it pass.
- Verify no existing tests regress.

5. Document
- Record root cause and prevention in the task summary.
