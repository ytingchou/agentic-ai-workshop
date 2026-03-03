---
description: Run a focused security and safety review for agent-generated code and automation changes.
---

# Security Review Workflow

1. Threat scan
- Check new command execution paths for destructive patterns.
- Check file write scope and secret handling.

2. Input validation review
- Confirm all external input is validated.
- Confirm error responses are explicit and non-sensitive.

3. Hook and rules review
- Confirm safety hooks still block dangerous operations.
- Confirm rules did not accidentally disable guardrails.

4. Evidence capture
- Record files reviewed and risk findings.
- Provide severity (low/medium/high) and mitigation.

5. Exit criteria
- No unresolved high severity issue.
- Mitigations documented for medium findings.
