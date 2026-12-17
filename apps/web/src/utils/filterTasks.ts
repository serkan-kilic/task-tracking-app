import type { TaskPriorityFilter } from "../store/taskFilterStore";
import type { Task } from "../types/task";

export function filterTasks(taskList: Task[],priority: TaskPriorityFilter,searchText: string): Task[]{
    const normalizedSearch = searchText.trim().toLocaleLowerCase('tr');

    return taskList.filter((task) => {
        const matchesPriority = priority === 'all' || task.priority === priority;
        const matchesSearch = task.title.trim().toLocaleLowerCase('tr').includes(normalizedSearch);

        return matchesPriority && matchesSearch;
    });
}