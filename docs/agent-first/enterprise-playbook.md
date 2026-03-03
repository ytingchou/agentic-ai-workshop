# Enterprise Playbook

## Governance Layers
1. Policy layer
- Organizational requirements and approval rules.

2. Agent control layer
- AGENTS.md, Cline rules, workflows, hooks.

3. Evidence layer
- Test logs, verification scripts, release packet, rollback plan.

## Recommended Enterprise Sequence
1. Policy pre-check (`policy-compliance-reviewer`)
2. Scoped implementation (`/feature-delivery.md`)
3. Change control (`/change-control-gate.md`)
4. Security review (`/security-review.md`)
5. Evidence packet (`release-evidence-writer`)

## Failure Policy
- High severity unresolved issue => `NO-GO`
- Medium severity allowed only with explicit mitigation owner
- Missing rollback or missing verification evidence => `NO-GO`
