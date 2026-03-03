---
name: test-and-quality-gatekeeper
description: Enforce test-first quality checks and regression protection for workshop tasks. Use when validating behavior changes, adding edge-case tests, hardening fragile logic, or preparing release-ready verification summaries.
---

# Test And Quality Gatekeeper

## Testing Workflow
1. Identify behavior changes and risk points.
2. Add or update at least one test per changed behavior.
3. Validate success path and at least one failure path.
4. Report exact commands used and outcomes.

## Required Checks
- `npm run lint` for touched workspaces
- `npm run test` for touched workspaces
- `bash scripts/check-workshop.sh` if docs/skills/labs changed

## Review Lens
- Look for contract drift between shared and api/web.
- Look for untested branches introduced by conditionals.
- Look for silent behavior changes in formatting output.
