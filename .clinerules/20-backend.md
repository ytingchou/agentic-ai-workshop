---
paths:
  - "apps/api/**"
---

# Backend-Focused Rules

- Validate incoming payloads before writing state.
- Return explicit JSON error messages for invalid input.
- Preserve existing routes unless migration is explicitly requested.
- Add tests for both success and failure paths.
