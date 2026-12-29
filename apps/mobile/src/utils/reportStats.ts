import type { Task } from "../types/task";
import { isOverdue } from "./isOverdue";

export type ReportStats = {
    total: number,
    slices: {
        done: number,
        overdue: number,
        inProgress: number,
        todo: number,
    }
    byPriority: {
        low: number,
        medium: number,
        high: number,
    }
    completionRate: number | null,
    onTimeRate: number | null
}

export function reportStats(tasks: Task[],today: string): ReportStats{
    const slices = {
        done: 0,
        overdue: 0,
        inProgress: 0,
        todo: 0,
    };

    const byPriority = {
        low: 0,
        medium: 0,
        high: 0,
    };

    let onTimeEligible = 0;
    let onTimeDone = 0;

    for (const task of tasks){
        if(task.priority in byPriority){
            byPriority[task.priority] += 1;
        }

        const isDone = task.status === "done";

        if(isDone){
            slices.done += 1;
            if(task.due_date && task.end_date){
                onTimeEligible += 1;
                if(task.end_date <= task.due_date){
                    onTimeDone += 1;
                }
            }
        } else if (isOverdue(task,today)){
            slices.overdue += 1;
        } else if (task.status === "in_progress"){
            slices.inProgress += 1;
        } else {
            slices.todo += 1;
        }
    }
    const total = tasks.length;

        return{
            total,
            slices,
            byPriority,
            completionRate: total === 0 ? null : slices.done / total,
            onTimeRate: onTimeEligible === 0 ? null : onTimeDone / onTimeEligible,
        }
}