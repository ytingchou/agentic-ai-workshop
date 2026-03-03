---
name: policy-compliance-reviewer
description: Review planned or completed changes for policy compliance, governance controls, and audit readiness. Use when preparing enterprise change approvals, validating safety requirements, or checking whether delivery evidence meets organizational standards.
---

# Policy Compliance Reviewer

## Review Checklist
- Confirm acceptance criteria are explicit and testable.
- Confirm rollback strategy exists and is feasible.
- Confirm evidence commands are present and reproducible.
- Confirm guardrails (rules/hooks) remain active.

## Output Format
1. Compliance status: pass/fail
2. Findings by severity
3. Required remediations
4. Approval recommendation: GO or NO-GO

## Severity Model
- High: blocks release
- Medium: release allowed only with documented mitigation
- Low: improvement recommendation
