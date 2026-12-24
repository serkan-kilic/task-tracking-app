export const TASK_STATUSES = ["todo","in_progress","done"] as const;
export const TASK_PRIORITIES = ["low","medium","high"] as const;

export const STATUS_LABELS: Record<TaskStatus,string> = {
    "todo": "Yapılacak",
    "in_progress": "Yapılıyor",
    "done": "Tamamlandı"
}
export const PRIORITY_LABELS: Record<TaskPriority,string> = {
    "low": "Düşük",
    "medium": "Normal",
    "high": "Yüksek" 
}

export type TaskStatus = (typeof TASK_STATUSES)[number]; //tipler kod derlenirken silindiği için bunları derlendikten sonrada kullanabilmek için dizide tutarız
export type TaskPriority = (typeof TASK_PRIORITIES)[number];

export type Task = {
    id: number;
    user_id: number | null;
    created_at: string;
    start_date: string;
    end_date: string | null;
    due_date: string;
    title: string;
    description: string | null;
    status: TaskStatus;
    priority: TaskPriority;
}
