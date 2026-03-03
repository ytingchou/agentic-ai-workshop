# Lab 03 - Skills Authoring

## 目標
- 了解 skill 觸發條件由 `description` 決定
- 實測 workspace skills 的觸發準確度

## 前置條件
- 已完成 Lab 02

## 步驟
1. 檢查技能目錄
- `.cline/skills/feature-slicing-planner`
- `.cline/skills/ts-fullstack-implementer`
- `.cline/skills/test-and-quality-gatekeeper`
- `.cline/skills/workflow-author`
- `.cline/skills/incident-debugger`
2. 測試 prompt 命中
```text
Plan this request into delivery slices with acceptance criteria and rollback.
```
```text
Fix this regression with root cause + minimal patch + regression test.
```
3. 使用驗證腳本
```bash
bash scripts/verify-skill.sh
```

## 驗收標準
- 技能 frontmatter 完整（name + description）
- 至少 4/5 測試 prompt 命中正確技能語義

## 常見錯誤
- description 太短，觸發語境不清楚

## 延伸挑戰
- 為其中一個 skill 新增 references 檔，並在 SKILL.md 以連結方式引用
