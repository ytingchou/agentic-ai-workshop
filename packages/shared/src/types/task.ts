export type TaskStatus = "todo" | "in-progress" | "done";

export interface Task {
  id: string;
  title: string;
  status: TaskStatus;
  owner: string;
  createdAt: string;
}

export interface CreateTaskInput {
  title: string;
  owner: string;
}
