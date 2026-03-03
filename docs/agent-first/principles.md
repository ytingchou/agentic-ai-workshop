# Agent-First Principles

## 1. Contract Before Code
先建立規範層（Rules / AGENTS / Skills），再讓 agent 實作。這可以把錯誤提前到規劃階段。

## 2. Deterministic Workflows
把重複工作寫成 workflow（markdown）與 hook（程式化規則），降低人為遺漏。

## 3. Context Budgeting
使用 `.clineignore` 先刪掉無效 context，再用 rules/skills 把高價值 context 拉進來。

## 4. Parallel Discovery
需要跨模組理解時先用 subagents 平行研究，主 agent 再整合與實作。

## 5. Evidence-Based Completion
每次交付都要附測試、命令輸出摘要、風險說明，而不是只說「已完成」。
