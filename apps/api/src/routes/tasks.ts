import { createTask, summarizeTasks, type CreateTaskInput, type Task } from "@workshop/shared";

export class TaskStore {
  private readonly tasks: Task[] = [];

  list(): Task[] {
    return [...this.tasks];
  }

  metrics() {
    return summarizeTasks(this.tasks);
  }

  create(input: CreateTaskInput): Task {
    if (!input.title || !input.owner) {
      throw new Error("title and owner are required");
    }

    const task = createTask(input);
    this.tasks.push(task);
    return task;
  }
}
