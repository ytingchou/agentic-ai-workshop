import test from "node:test";
import assert from "node:assert/strict";

import { createTask, isTaskStatus, summarizeTasks } from "../src/index.js";

test("createTask returns normalized task object", () => {
  const task = createTask({ title: "  Design hooks  ", owner: "  Dana " });

  assert.equal(task.title, "Design hooks");
  assert.equal(task.owner, "Dana");
  assert.equal(task.status, "todo");
  assert.ok(task.id.length > 10);
});

test("isTaskStatus validates known statuses", () => {
  assert.equal(isTaskStatus("todo"), true);
  assert.equal(isTaskStatus("in-progress"), true);
  assert.equal(isTaskStatus("done"), true);
  assert.equal(isTaskStatus("blocked"), false);
});

test("summarizeTasks returns status counts", () => {
  const summary = summarizeTasks([
    { id: "1", title: "A", owner: "U", status: "todo", createdAt: "2026-01-01" },
    { id: "2", title: "B", owner: "U", status: "done", createdAt: "2026-01-01" },
    { id: "3", title: "C", owner: "U", status: "done", createdAt: "2026-01-01" }
  ]);

  assert.deepEqual(summary, { todo: 1, "in-progress": 0, done: 2 });
});
