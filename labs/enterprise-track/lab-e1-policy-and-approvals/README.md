# E1 - Policy And Approvals

## 目標
- 將 agent-first flow 對齊 enterprise change policy
- 使用 governance rules + compliance skill 進行 pre-implementation gate

## 前置條件
- 已完成核心 Lab 00-08

## 步驟
1. 啟用 enterprise governance 規範
- 檢查 `.clinerules/30-enterprise-governance.md`
2. 使用 skill 做 compliance 預審
```text
Use policy-compliance-reviewer to review this planned change and list missing approval artifacts.
```
3. 補齊缺少項目
- Acceptance criteria
- Rollback plan
- 驗證命令清單

## 驗收標準
- 產出 pass/fail 與 severity findings
- 補齊後可得到 `GO` 建議

## 常見錯誤
- 只有功能描述，缺少 rollback 條件
- 驗證項目未包含 hooks/rules 完整性

## 延伸挑戰
- 把 team 內部政策條文轉換成可機器檢查的 checklist
