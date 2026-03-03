# Lab 02 - Rules And AGENTS

## 目標
- 實作 always-on 規則與 conditional 規則
- 驗證 root 與子目錄 AGENTS 合作方式

## 前置條件
- 已完成 Lab 01

## 步驟
1. 檢查規則檔
- `.clinerules/01-core-rules.md`
- `.clinerules/10-frontend.md`
- `.clinerules/20-backend.md`
2. 驗證 conditional paths
```text
I need to update apps/web/src/app.ts, apply relevant rules first.
```
```text
I need to modify apps/api/src/server.ts, apply relevant rules first.
```
3. 驗證 AGENTS 覆蓋
```text
Within apps/api only, list all constraints you must follow.
```

## 驗收標準
- web 任務觸發 frontend rules
- api 任務觸發 backend rules
- Cline 可列出 root + 子目錄 AGENTS 的有效規範

## 常見錯誤
- YAML frontmatter 不完整（缺 `---`）導致 conditional rule 不生效

## 延伸挑戰
- 新增一份 docs-specific rule（`paths: ["docs/**", "**/*.md"]`）並驗證觸發
