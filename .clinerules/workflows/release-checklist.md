---
description: Prepare a workshop release by validating labs, skills, and CI expectations.
---

# Release Checklist Workflow

1. Run structural checks
- `bash scripts/check-workshop.sh`
- `bash scripts/verify-lab.sh`
- `bash scripts/verify-skill.sh`

2. Run code quality checks
- `npm run lint`
- `npm run test`

3. Validate docs integrity
- Ensure each lab has objective, steps, acceptance criteria, and troubleshooting sections.
- Ensure links in root README point to existing files.

4. Prepare release notes
- Summarize what changed in labs, skills, and project scaffolding.
- List known gaps and defer items.
