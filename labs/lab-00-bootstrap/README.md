# Lab 00 - Bootstrap

## 目標
- 啟動 workshop monorepo
- 確認 Cline 可讀取專案結構
- 跑過基線檢查腳本

## 前置條件
- 已安裝 Node 20+
- 已安裝 Cline extension

## 步驟
1. 安裝依賴
```bash
npm install
```
2. 跑基線檢查
```bash
npm run check
bash scripts/check-workshop.sh
```
3. 在 Cline 試一個最小 prompt
```text
Read this repository and summarize architecture in 8 bullets.
```

## 驗收標準
- `npm run check` 成功
- Cline 能指出 `apps/api`, `apps/web`, `packages/shared`, `.clinerules`, `.cline/skills`

## 常見錯誤
- `jq: command not found`: 安裝 jq 以支援 hooks
- TS compile error: 先確認 Node 版本與 `npm install` 完整執行

## 延伸挑戰
- 讓 Cline 用 3 種視角（backend/frontend/platform）各輸出一份架構摘要
