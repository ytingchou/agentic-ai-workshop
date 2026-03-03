# Cline Agent-First Workshop Repo

完整示範如何在真實 TypeScript monorepo 中使用 Cline 的 customization 能力：
- Rules
- Skills
- Workflows
- Hooks
- .clineignore
- Subagents

本 repo 對應 **1-2 天實戰工作坊**，語言為繁中（指令與程式碼維持英文）。

## Who This Is For
- 想落地 agent-first 開發流程的工程團隊
- 想建立可重複、可驗證、可擴充的 Cline 使用規範
- 想在企業/內訓場景使用可直接跟做的 labs

## Workshop Structure
- `labs/lab-00-bootstrap` 到 `labs/lab-08-evals-and-hardening`
- `labs/enterprise-track/*` 為企業治理版進階路徑（E1-E3）
- `docs/agent-first/*` 提供觀念、prompt 模式、評分規範
- `.clinerules/*`、`.cline/skills/*`、`AGENTS.md` 為可直接實戰的設定

## Repository Layout

```text
apps/
  api/                # HTTP API and task routes
  web/                # Rendering and UI-facing formatting
packages/
  shared/             # Shared contracts and utilities
.clinerules/
  *.md                # Rules (always-on + conditional)
  workflows/          # Slash workflows
  hooks/              # TaskStart / PreToolUse / PostToolUse
.cline/skills/        # Workspace skills
labs/                 # Step-by-step workshop labs
docs/agent-first/     # Concepts and evaluation rubric
scripts/              # Verification scripts for labs/skills/repo
```

## Prerequisites
- Node.js 20+
- npm 10+
- Cline (VS Code extension) and optional Cline CLI
- `jq`（用於 hooks JSON parsing）

## Quick Start

```bash
npm install
npm run check
bash scripts/verify-lab.sh
bash scripts/verify-skill.sh
```

## Suggested Schedule

### Day 1 AM
1. Lab 00: Bootstrap
2. Lab 01: .clineignore
3. Lab 02: Rules + AGENTS
4. Lab 03: Skills

### Day 1 PM
5. Lab 04: Workflows
6. Lab 05: Hooks
7. Lab 06: Subagents

### Day 2
8. Lab 07: Agent-first delivery
9. Lab 08: Evals and hardening

### Enterprise Add-On
10. E1: Policy and approvals
11. E2: Audit hooks and change control
12. E3: Release readiness and evidence

## Key Deliverables
- Root/subfolder `AGENTS.md`
- Rules with conditional `paths` frontmatter
- 7 reusable workspace skills
- 5 reusable workflows
- 3 workspace hooks with safety guardrails
- End-to-end labs and scoring rubric
- Enterprise governance track with audit-ready outputs

## Verification Commands

```bash
npm run lint
npm run test
bash scripts/check-workshop.sh
bash scripts/verify-lab.sh
bash scripts/verify-skill.sh
bash scripts/verify-enterprise-labs.sh
bash scripts/eval-workshop.sh
```

## Official References Used
- https://docs.cline.bot/customization/overview
- https://docs.cline.bot/customization/cline-rules
- https://docs.cline.bot/customization/skills
- https://docs.cline.bot/customization/workflows
- https://docs.cline.bot/customization/hooks
- https://docs.cline.bot/customization/clineignore
- https://docs.cline.bot/features/subagents
