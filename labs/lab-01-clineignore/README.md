# Lab 01 - .clineignore

## 目標
- 理解 `.clineignore` 與 `.gitignore` 的差異
- 控制 Cline 自動 context 載入範圍

## 前置條件
- 已完成 Lab 00

## 步驟
1. 打開 `.clineignore`，確認關鍵 pattern
- `node_modules/`
- `dist/`
- `coverage/`
- `.env*`
2. 在 Cline 問題中比較前後差異
```text
Compare context size before and after applying .clineignore patterns.
```
3. 測試 explicit file mention 覆蓋 ignore
```text
Read @/node_modules/some-package/package.json and tell me version.
```

## 驗收標準
- Cline 說明自動 context 已排除大檔與依賴
- `@` 明確引用仍可讀取被忽略檔案

## 常見錯誤
- 把必要檔（如 `package.json`）也忽略掉，導致 agent 缺少關鍵上下文

## 延伸挑戰
- 針對 monorepo 新增更細的 ignore 規則，並測試 token 使用變化
