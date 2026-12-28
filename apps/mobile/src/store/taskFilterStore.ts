import { create } from "zustand";
import type { TaskPriority, TaskStatus } from "../types/task";

export type TaskPriorityFilter = TaskPriority | 'all';

type TaskFilterState = {
    priority: TaskPriorityFilter;
    search: string;

    setPriority: (priority: TaskPriorityFilter) => void;
    setSearch: (search: string) => void;
}

export const useTaskFilterStore = create<TaskFilterState>()((set) => ({
    priority: 'all',
    search: '',

    setPriority: (priority) => set({priority}), // set() içerisine TaskFilterState in güncel durumu gelir. {} ile dizinin içerisinden sadece gerekli eleman değiştirilir
    setSearch: (search) => set({search})
}));