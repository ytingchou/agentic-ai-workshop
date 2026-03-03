# Lab 08 - Evals And Hardening

## 目標
- 使用固定 rubric 評估 agent-first 成熟度
- 建立 release 前硬化流程

## 前置條件
- 已完成 Lab 07

## 步驟
1. 執行檢查腳本
```bash
bash scripts/check-workshop.sh
bash scripts/verify-lab.sh
bash scripts/verify-skill.sh
bash scripts/eval-workshop.sh
```
2. 對照 rubric
- `docs/agent-first/rubric.md`
3. 補齊缺口並重新評分

## 驗收標準
- 結構檢查全部通過
- labs 與 skills 驗證通過
- rubric 自評 >= 80 分

## 常見錯誤
- 只有功能可跑，但缺完整驗收敘述
- 改了流程卻沒更新對應 lab 文件

## 延伸挑戰
- 將 rubric 納入 CI gate（例如分數低於門檻即 fail）
