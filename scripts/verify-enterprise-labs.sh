#!/usr/bin/env bash
set -euo pipefail

files=(
  "labs/enterprise-track/lab-e1-policy-and-approvals/README.md"
  "labs/enterprise-track/lab-e2-audit-hooks-and-change-control/README.md"
  "labs/enterprise-track/lab-e3-release-readiness-and-evidence/README.md"
)

for file in "${files[@]}"; do
  [[ -f "$file" ]] || { echo "[FAIL] Missing $file"; exit 1; }
  grep -q "## 目標" "$file" || { echo "[FAIL] $file missing 目標 section"; exit 1; }
  grep -q "## 步驟" "$file" || { echo "[FAIL] $file missing 步驟 section"; exit 1; }
  grep -q "## 驗收標準" "$file" || { echo "[FAIL] $file missing 驗收標準 section"; exit 1; }
done

echo "[PASS] Enterprise lab verification succeeded."
