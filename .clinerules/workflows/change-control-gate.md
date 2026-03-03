---
description: Execute enterprise-style change control with risk classification, approval checkpoints, and rollback evidence.
---

# Change Control Gate Workflow

1. Classify risk
- Mark change as low/medium/high.
- Provide one-sentence rationale.

2. Define blast radius
- List all impacted modules and external interfaces.
- Identify data/schema/API contract impact.

3. Build rollback plan
- Specify rollback trigger conditions.
- Specify exact commands or file reversion strategy.

4. Collect approval packet
- Include implementation summary.
- Include test evidence.
- Include known residual risks.

5. Execute gated validation
- `npm run lint`
- `npm run test`
- `bash scripts/verify-lab.sh --quick`

6. Final decision
- Output `GO` or `NO-GO` with rationale.
