#!/usr/bin/env bash
set -euo pipefail

score=0

if [[ -f .clineignore ]]; then
  ((score += 10))
fi

if [[ -f AGENTS.md && -f apps/api/AGENTS.md && -f apps/web/AGENTS.md ]]; then
  ((score += 15))
fi

if [[ -d .cline/skills && $(find .cline/skills -name SKILL.md | wc -l) -ge 5 ]]; then
  ((score += 20))
fi

if [[ -d .clinerules/workflows && $(find .clinerules/workflows -name '*.md' | wc -l) -ge 3 ]]; then
  ((score += 15))
fi

if [[ -x .clinerules/hooks/TaskStart && -x .clinerules/hooks/PreToolUse && -x .clinerules/hooks/PostToolUse ]]; then
  ((score += 15))
fi

if [[ -d labs && $(find labs -mindepth 1 -maxdepth 1 -type d | wc -l) -ge 9 ]]; then
  ((score += 15))
fi

if [[ -d labs/enterprise-track && $(find labs/enterprise-track -mindepth 1 -maxdepth 1 -type d | wc -l) -ge 3 ]]; then
  ((score += 10))
fi

if [[ $score -ge 90 ]]; then
  verdict="PASS"
else
  verdict="REVIEW"
fi

echo "Workshop score: $score/110 ($verdict)"
