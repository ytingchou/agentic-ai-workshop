import test from "node:test";
import assert from "node:assert/strict";

import { renderDashboard } from "../src/app.js";

test("renderDashboard includes progress and tasks", () => {
  const output = renderDashboard([
    {
      id: "a",
      title: "Set up hooks",
      owner: "Jess",
      status: "done",
      createdAt: "2026-03-04"
    },
    {
      id: "b",
      title: "Write labs",
      owner: "Kim",
      status: "todo",
      createdAt: "2026-03-04"
    }
  ]);

  assert.match(output, /Total tasks: 2/);
  assert.match(output, /Completed: 1/);
  assert.match(output, /Progress: 50%/);
  assert.match(output, /Set up hooks/);
  assert.match(output, /Write labs/);
});
