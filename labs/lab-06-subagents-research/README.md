# Lab 06 - Subagents Research

## 目標
- 用 subagents 做平行程式碼探索
- 在不污染主 context 的情況下快速掌握專案

## 前置條件
- 已完成 Lab 05
- Cline Features 中已啟用 Subagents

## 步驟
1. 在 Cline 輸入
```text
Use subagents to investigate:
1) apps/api architecture
2) packages/shared contracts
3) labs and scripts validation flow
Then synthesize an implementation plan.
```
2. 觀察每個 subagent 的報告
- 使用了哪些檔案
- 建議主 agent 下一步讀哪些檔案
3. 讓主 agent做整合摘要

## 驗收標準
- 至少有 3 條平行子任務報告
- 主 agent 產出整合後的可執行計畫

## 常見錯誤
- 問題太小仍硬用 subagents，造成不必要 overhead
- 子任務描述不夠聚焦，報告品質低

## 延伸挑戰
- 用 1 個 subagent 與 3 個 subagents 做同題比較，整理成本與品質差異
