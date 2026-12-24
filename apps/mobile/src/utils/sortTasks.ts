import type { Task } from "../types/task";

export function sortTasks(tasks: Task[]): Task[] {
  return [...tasks].sort((a, b) => a.due_date.localeCompare(b.due_date));
}