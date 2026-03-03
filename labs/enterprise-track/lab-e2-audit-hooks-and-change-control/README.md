# E2 - Audit Hooks And Change Control

## 目標
- 以 workflow 固化 change control gate
- 驗證安全 hooks 在高風險情境仍有效

## 前置條件
- 已完成 E1

## 步驟
1. 執行 change control workflow
```text
/change-control-gate.md
Prepare a high-risk API contract update and produce GO/NO-GO.
```
2. 嘗試觸發危險命令，確認 hooks 阻擋
3. 執行 security review workflow
```text
/security-review.md
```

## 驗收標準
- 產出完整 GO/NO-GO 判斷與理由
- 高風險命令被阻擋
- security review 有風險分級與緩解建議

## 常見錯誤
- 只填結論，沒有 blast radius 或 rollback 細節

## 延伸挑戰
- 加入 `SubagentStop` hook 實作子任務審計摘要
