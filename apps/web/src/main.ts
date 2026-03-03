import { renderDashboard } from "./app.js";

const sample = [
  {
    id: "task-1",
    title: "Define Cline rules",
    owner: "Taylor",
    status: "in-progress",
    createdAt: "2026-03-04T00:00:00.000Z"
  },
  {
    id: "task-2",
    title: "Publish lab docs",
    owner: "Robin",
    status: "done",
    createdAt: "2026-03-04T00:00:00.000Z"
  }
] as const;

console.log(renderDashboard([...sample]));
