import { create } from "zustand";
import type { TaskPriority, TaskStatus } from "../types/task";

export type TaskPriorityFilter = TaskPriority | 'all';

type TaskFilterState = {
    selectedStatuses: TaskStatus[];
    priority: TaskPriorityFilter;
    search: string;

    toggleStatus: (status: TaskStatus) => void;
    setPriority: (priority: TaskPriorityFilter) => void;
    setSearch: (search: string) => void;
}

export const useTaskFilterStore = create<TaskFilterState>()((set) => ({
    selectedStatuses: [],
    priority: 'all',
    search: '',

    toggleStatus: (status) => set((state) => {
        const exists = state.selectedStatuses.includes(status);  // o anki durumda selectedStatuses içerisinde status varmı

        const nextStatuses = exists 
        ? state.selectedStatuses.filter((s) => s !== status) //varsa çıkart
        : [...state.selectedStatuses,status]; // yoksa ekle

        return {selectedStatuses: nextStatuses} // yeni selectedStatusu döndür
    }),
    setPriority: (priority) => set({priority}), // set() içerisine TaskFilterState in güncel durumu gelir. {} ile dizinin içerisinden sadece gerekli eleman değiştirilir
    setSearch: (search) => set({search})
}));