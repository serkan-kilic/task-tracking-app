import { useTasks } from "../hooks/useTasks";
import { useTaskFilterStore, type TaskPriorityFilter } from "../store/taskFilterStore";
import { TASK_STATUSES, type Task, type TaskStatus } from "../types/task";
import { filterTasks } from "../utils/filterTasks";
import { sortTasks } from "../utils/sortTasks";
import { TaskColumn } from "./TaskColumn";

function getColumnTasks(
  tasks: Task[],
  status: TaskStatus,
  selectedStatuses: TaskStatus[],
  priority: TaskPriorityFilter,
  search: string
): Task[] {
  const columnTasks = tasks.filter((task) => task.status === status);
  const shouldFilter = selectedStatuses.length === 0 || selectedStatuses.includes(status);
  const visibleTasks = shouldFilter ? filterTasks(columnTasks, priority, search) : columnTasks;

  return sortTasks(visibleTasks);
}

export function TaskBoard() {
  const { data, isPending, isError, error } = useTasks();

  const selectedStatuses = useTaskFilterStore((s) => s.selectedStatuses);
  const priority = useTaskFilterStore((s) => s.priority);
  const search = useTaskFilterStore((s) => s.search);
  const toggleStatus = useTaskFilterStore((s) => s.toggleStatus);

  if (isPending) {
    return (
      <div className="board-status" role="status" aria-live="polite">
        <span className="board-status__spinner" aria-hidden="true" />
        <p className="board-status__text">Görevler yükleniyor...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="board-status board-status--error" role="alert">
        <p className="board-status__title">Görevler yüklenemedi</p>
        <p className="board-status__detail">{error.message}</p>
      </div>
    );
  }

  const tasks = data ?? [];

  return (
    <div className="board">
      {TASK_STATUSES.map((status) => {
        const columnTasks = getColumnTasks(
          tasks,
          status,
          selectedStatuses,
          priority,
          search
        );

        return (
          <TaskColumn
            key={status}
            status={status}
            tasks={columnTasks}
            isSelected={selectedStatuses.includes(status)}
            onToggle={() => toggleStatus(status)}
          />
        );
      })}
    </div>
  );
}