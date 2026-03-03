---
paths:
  - "apps/web/**"
---

# Frontend-Focused Rules

- Keep rendering logic pure and testable.
- Avoid embedding API side effects in formatting functions.
- Ensure output remains readable on narrow terminals.
- When changing render behavior, update snapshot-like assertions in tests.
