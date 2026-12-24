import type { TaskStatus } from "../types/task";

export function getLocalToday(): string{
    return new Date().toLocaleDateString('sv-SE');
}

export function getEndDateForStatus(status: TaskStatus): string | null{
    return status === 'done' ? getLocalToday() : null;
}