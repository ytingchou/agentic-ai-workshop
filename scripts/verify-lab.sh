#!/usr/bin/env bash
set -euo pipefail

quick_mode="false"
if [[ "${1:-}" == "--quick" ]]; then
  quick_mode="true"
fi

labs=(
  "lab-00-bootstrap"
  "lab-01-clineignore"
  "lab-02-rules-and-agents"
  "lab-03-skill-authoring"
  "lab-04-workflows"
  "lab-05-hooks-guardrails"
  "lab-06-subagents-research"
  "lab-07-agent-first-delivery"
  "lab-08-evals-and-hardening"
)

for lab in "${labs[@]}"; do
  file="labs/${lab}/README.md"
  [[ -f "$file" ]] || { echo "[FAIL] Missing $file"; exit 1; }

  if [[ "$quick_mode" == "false" ]]; then
    grep -q "## 目標" "$file" || { echo "[FAIL] $file missing 目標 section"; exit 1; }
    grep -q "## 步驟" "$file" || { echo "[FAIL] $file missing 步驟 section"; exit 1; }
    grep -q "## 驗收標準" "$file" || { echo "[FAIL] $file missing 驗收標準 section"; exit 1; }
  fi
done

echo "[PASS] Lab verification succeeded."
