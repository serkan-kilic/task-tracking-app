import { useState } from "react";
import { useCreateTask } from "../hooks/useCreateTask";
import { useTasks } from "../hooks/useTasks";
import { useUpdateTask } from "../hooks/useUpdateTask";
import type { TaskFormValues } from "../schemas/task";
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

  const createTaskMutation = useCreateTask();
  const updateTaskMutation = useUpdateTask();

  const [editingTaskId,setEditingTaskId] = useState<number | null>(null);
  const [isCreatingInTodo,setIsCreatingInTodo] = useState(false);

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

  const handleStartCreate = () => {
    setEditingTaskId(null);
    setIsCreatingInTodo(true);
    createTaskMutation.reset();
  };

  const handleCancelCreate = () => {
    setIsCreatingInTodo(false);
    createTaskMutation.reset();
  };

  const handleCreateTask = (values: TaskFormValues) => {
    createTaskMutation.mutate(values, {
      onSuccess: () => {
        setIsCreatingInTodo(false);
      },
    });
  };

  const handleStartEdit = (taskId: number) => {
    setIsCreatingInTodo(false);
    setEditingTaskId(taskId);
    updateTaskMutation.reset();
  };

  const handleCancelEdit = () => {
    setEditingTaskId(null);
    updateTaskMutation.reset();
  };

  const handleUpdateTask = (id: number, values: TaskFormValues) => {
    updateTaskMutation.mutate({id,values},{
      onSuccess: () => {
        setEditingTaskId(null);
      },
    });
  };

  const createTaskError = createTaskMutation.error instanceof Error ? createTaskMutation.error.message : null;
  const updateTaskError = updateTaskMutation.error instanceof Error ? updateTaskMutation.error.message : null;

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
            editingTaskId={editingTaskId}
            isUpdatingTask={updateTaskMutation.isPending}
            updateTaskError={updateTaskError}
            onStartEdit={handleStartEdit}
            onCancelEdit={handleCancelEdit}
            onUpdateTask={handleUpdateTask}
            isCreatingInTodo={isCreatingInTodo}
            isCreatingTask={createTaskMutation.isPending}
            createTaskError={createTaskError}
            onStartCreate={handleStartCreate}
            onCancelCreate={handleCancelCreate}
            onCreateTask={handleCreateTask}
          />
        );
      })}
    </div>
  );
}