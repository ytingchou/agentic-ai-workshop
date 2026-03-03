# E3 - Release Readiness And Evidence

## 目標
- 產出可稽核的 release evidence packet
- 使用 release-evidence-writer 建立標準化交付紀錄

## 前置條件
- 已完成 E2

## 步驟
1. 執行驗證命令
```bash
npm run check
bash scripts/verify-lab.sh
bash scripts/verify-skill.sh
bash scripts/eval-workshop.sh
```
2. 使用技能整理證據
```text
Use release-evidence-writer to generate an enterprise-ready release evidence packet.
```
3. 對照 rubric 與 change-control 輸出，確認一致性

## 驗收標準
- 產出含 scope/files/tests/risks/rollback 的 evidence packet
- 所有命令結果可追溯

## 常見錯誤
- 將推測寫成事實
- 省略未解風險

## 延伸挑戰
- 將 evidence packet 上傳到你的 CI artifact 或內部變更系統
