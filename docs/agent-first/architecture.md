# Agent-First Architecture In This Repo

## Layers
1. Governance layer
- `AGENTS.md`
- `.clinerules/*.md`

2. Capability layer
- `.cline/skills/*/SKILL.md`
- `.clinerules/workflows/*.md`
- `.clinerules/hooks/*`

3. Product layer
- `apps/api`
- `apps/web`
- `packages/shared`

4. Learning layer
- `labs/*`
- `docs/agent-first/*`

## Decision Flow
1. Rules + AGENTS constrain behavior.
2. Skill descriptions determine specialized behavior triggers.
3. Workflows orchestrate repeatable multi-step execution.
4. Hooks enforce hard guardrails at runtime.
5. Tests/scripts provide objective pass/fail signals.
