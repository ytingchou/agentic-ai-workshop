#!/usr/bin/env bash
set -euo pipefail

required_paths=(
  "AGENTS.md"
  ".clineignore"
  ".clinerules/01-core-rules.md"
  ".clinerules/30-enterprise-governance.md"
  ".clinerules/workflows/feature-delivery.md"
  ".clinerules/workflows/change-control-gate.md"
  ".clinerules/workflows/security-review.md"
  ".clinerules/hooks/TaskStart"
  ".cline/skills/feature-slicing-planner/SKILL.md"
  ".cline/skills/policy-compliance-reviewer/SKILL.md"
  ".cline/skills/release-evidence-writer/SKILL.md"
  "apps/api/src/server.ts"
  "apps/web/src/app.ts"
  "packages/shared/src/index.ts"
  "labs/lab-08-evals-and-hardening/README.md"
  "labs/enterprise-track/lab-e3-release-readiness-and-evidence/README.md"
)

for path in "${required_paths[@]}"; do
  if [[ ! -e "$path" ]]; then
    echo "[FAIL] Missing required path: $path"
    exit 1
  fi
done

echo "[PASS] Workshop structure check succeeded."
