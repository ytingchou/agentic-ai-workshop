import { randomUUID } from "node:crypto";
import type { CreateTaskInput, Task, TaskStatus } from "./types/task.js";

export type { CreateTaskInput, Task, TaskStatus };

export const TASK_STATUS_ORDER: TaskStatus[] = ["todo", "in-progress", "done"];

export function createTask(input: CreateTaskInput): Task {
  return {
    id: randomUUID(),
    title: input.title.trim(),
    owner: input.owner.trim(),
    status: "todo",
    createdAt: new Date().toISOString()
  };
}

export function isTaskStatus(value: string): value is TaskStatus {
  return TASK_STATUS_ORDER.includes(value as TaskStatus);
}

export function summarizeTasks(tasks: Task[]): Record<TaskStatus, number> {
  return tasks.reduce<Record<TaskStatus, number>>(
    (acc, task) => {
      acc[task.status] += 1;
      return acc;
    },
    { todo: 0, "in-progress": 0, done: 0 }
  );
}
