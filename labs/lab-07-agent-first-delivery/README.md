# Lab 07 - Agent-First Delivery

## 目標
- 整合 rules + skills + workflows + hooks + subagents 完成交付
- 產出可驗收的跨層功能

## 前置條件
- 已完成 Lab 06

## 任務
新增 API 功能：`GET /api/tasks/:id`，並在 web 側新增單筆 task 顯示格式。

## 步驟
1. 用 subagents 做前置探索
```text
Use subagents to map all files impacted by adding GET /api/tasks/:id and a web formatter update.
```
2. 用 workflow 執行交付
```text
/feature-delivery.md
Add GET /api/tasks/:id with validation and tests, then update web rendering helper.
```
3. 讓 hooks 作為安全網，完成修改後跑驗證
```bash
npm run lint
npm run test
```

## 驗收標準
- API 路由與測試完成
- web 渲染邏輯與測試完成
- 驗證命令全綠
- 回報包含變更檔案、測試結果、風險說明

## 常見錯誤
- 只改 API 不改 shared/web 契約
- 忘記補失敗情境測試

## 延伸挑戰
- 加入 `PATCH /api/tasks/:id/status` 並沿用同流程交付
