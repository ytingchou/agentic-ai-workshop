# Lab 04 - Workflows

## 目標
- 使用 markdown workflows 固化重複流程
- 讓 agent 可透過 slash command 執行一致步驟

## 前置條件
- 已完成 Lab 03

## 步驟
1. 檢查 workflow 檔案
- `.clinerules/workflows/feature-delivery.md`
- `.clinerules/workflows/release-checklist.md`
- `.clinerules/workflows/bug-triage.md`
2. 在 Cline 觸發 workflow
```text
/feature-delivery.md
Implement a new API endpoint GET /api/tasks/:id with tests.
```
3. 觸發 release checklist
```text
/release-checklist.md
```

## 驗收標準
- agent 依序執行 workflow 步驟
- 失敗步驟會回報阻塞點而非直接跳過

## 常見錯誤
- workflow 描述過於抽象，造成 agent 自行猜測

## 延伸挑戰
- 新增一個 `incident-postmortem.md` workflow，固定事故回報格式
