import type { Task } from "@workshop/shared";

export function renderDashboard(tasks: Task[]): string {
  const total = tasks.length;
  const done = tasks.filter((task) => task.status === "done").length;
  const progress = total === 0 ? 0 : Math.round((done / total) * 100);

  const lines = [
    "# Agent-First Workshop Dashboard",
    "",
    `Total tasks: ${total}`,
    `Completed: ${done}`,
    `Progress: ${progress}%`,
    "",
    "## Task List"
  ];

  for (const task of tasks) {
    lines.push(`- [${task.status}] ${task.title} (owner: ${task.owner})`);
  }

  return lines.join("\n");
}
