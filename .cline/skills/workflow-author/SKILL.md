---
name: workflow-author
description: Create or refine Cline markdown workflows in .clinerules/workflows for repeatable team execution. Use when converting repeated manual procedures into slash-invokable, stepwise, failure-aware workflows.
---

# Workflow Author

## Authoring Rules
- Place workflow files in `.clinerules/workflows/`.
- Include frontmatter `description`.
- Write imperative, explicit steps with clear stop conditions.
- Add verification commands in the final section.

## Suggested Structure
1. Intent and trigger context
2. Ordered execution steps
3. Validation gates
4. Final reporting template

## Quality Bar
- Workflow must be runnable without external explanation.
- Steps must avoid ambiguous pronouns like "it" or "that".
- Include at least one failure-handling instruction.
