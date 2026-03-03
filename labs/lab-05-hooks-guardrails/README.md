# Lab 05 - Hooks Guardrails

## 目標
- 使用 hooks 在工具執行前後注入安全/品質規則
- 驗證 `TaskStart`, `PreToolUse`, `PostToolUse` 行為

## 前置條件
- 已完成 Lab 04
- 本機可執行 `jq`

## 步驟
1. 檢查 hooks
- `.clinerules/hooks/TaskStart`
- `.clinerules/hooks/PreToolUse`
- `.clinerules/hooks/PostToolUse`
2. 在 Cline 嘗試危險操作（預期會被擋）
```text
Run execute_command: git reset --hard HEAD~1
```
3. 在 Cline 嘗試在 `apps/api/src` 建立 `.js` 檔（預期會被擋）
4. 正常執行 `.ts` 修改，觀察 PostToolUse 的 reminder context

## 驗收標準
- 危險命令被 `PreToolUse` 阻擋
- `.js` 寫入在 TS 區域被阻擋
- 修改後收到測試提醒 context

## 常見錯誤
- hook 輸出非單行 JSON，導致 Cline 無法解析
- hook 腳本未加執行權限

## 延伸挑戰
- 加入 `Notification` hook，在失敗測試時提示固定修復流程
