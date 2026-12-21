import type { Task } from "../types/task";
import { getLocalToday } from "./date";

export function isOverdue(task: Task,today: string = getLocalToday()): boolean{
    if(task.status === 'done'){
        return false;
    }

    return task.due_date < today;
}