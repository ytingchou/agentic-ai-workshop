---
name: release-evidence-writer
description: Produce release evidence packets from implementation and validation outputs. Use when teams need structured release notes, verification traces, risk summaries, and audit-friendly change records.
---

# Release Evidence Writer

## Evidence Packet Sections
1. Scope summary
2. Changed files and contracts
3. Validation commands and outcomes
4. Risk register and mitigations
5. Rollback procedure

## Writing Rules
- Use factual, command-backed statements only.
- Separate observed evidence from assumptions.
- Include unresolved issues explicitly.

## Minimum Inputs
- List of changed files
- Test/lint/verification command results
- Known risks
