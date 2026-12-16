export const TASK_STATUSES = ["todo","in_progress","done"] as const;
export const TASK_PRIORITIES = ["low","medium","high"] as const;

export type TaskStatus = (typeof TASK_STATUSES)[number]; //tipler kod derlenirken silindiği için bunları derlendikten sonrada kullanabilmek için dizide tutarız
export type TaskPriority = (typeof TASK_PRIORITIES)[number];

export type Task = {
    id: number;
    created_at: string;
    start_date: string;
    end_date: string | null;
    due_date: string;
    title: string;
    description: string | null;
    status: TaskStatus;
    priority: TaskPriority;
}
