---
name: incident-debugger
description: Triage and resolve code incidents with reproducible diagnosis and minimal-risk fixes. Use when the request includes runtime failures, regressions, flaky tests, broken workflows, or unclear error states.
---

# Incident Debugger

## Debug Sequence
1. Reproduce with a command or request payload.
2. Capture current and expected behavior.
3. Isolate likely source files.
4. Introduce smallest possible fix.
5. Add regression coverage.

## Output Requirements
- Root cause statement in one sentence.
- Evidence list (logs, failing command, file references).
- Fix summary and rollback option.
- Post-fix verification commands and results.

## Anti-Patterns
- Do not mix unrelated refactors into incident fixes.
- Do not claim resolution without rerunning relevant tests.
