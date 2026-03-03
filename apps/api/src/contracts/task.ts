import type { Task } from "@workshop/shared";

export interface TaskListResponse {
  tasks: Task[];
}

export interface ErrorResponse {
  error: string;
}
