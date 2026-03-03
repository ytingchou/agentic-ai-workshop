#!/usr/bin/env bash
set -euo pipefail

skills_dir=".cline/skills"

[[ -d "$skills_dir" ]] || { echo "[FAIL] Missing $skills_dir"; exit 1; }

for skill_path in "$skills_dir"/*; do
  [[ -d "$skill_path" ]] || continue
  skill_name=$(basename "$skill_path")
  skill_file="$skill_path/SKILL.md"

  [[ -f "$skill_file" ]] || { echo "[FAIL] Missing $skill_file"; exit 1; }

  grep -q "^---" "$skill_file" || { echo "[FAIL] $skill_file missing frontmatter"; exit 1; }
  grep -q "^name: ${skill_name}$" "$skill_file" || {
    echo "[FAIL] $skill_file name mismatch (expected ${skill_name})"
    exit 1
  }
  grep -q "^description:" "$skill_file" || { echo "[FAIL] $skill_file missing description"; exit 1; }
done

echo "[PASS] Skill verification succeeded."
