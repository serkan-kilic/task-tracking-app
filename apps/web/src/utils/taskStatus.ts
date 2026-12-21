import { TASK_STATUSES, type TaskStatus } from "../types/task";

export function getPreviousStatus(status: TaskStatus): TaskStatus | null {
    const index = TASK_STATUSES.indexOf(status);
    return index > 0 ? TASK_STATUSES[index - 1] : null;
}

export function getNextStatus(status: TaskStatus): TaskStatus | null{
    const index = TASK_STATUSES.indexOf(status);
    return index >= 0 && index < TASK_STATUSES.length-1 ? 
    TASK_STATUSES[index + 1] : null;
}