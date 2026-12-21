import { useUpdateTaskStatus } from "../hooks/useUpdateTaskStatus";
import { PRIORITY_LABELS, STATUS_LABELS, type Task } from "../types/task";
import { getLocalToday } from "../utils/date";
import { isOverdue } from "../utils/isOverdue";
import { getNextStatus, getPreviousStatus } from "../utils/taskStatus";

type TaskItemProps = {
  task: Task;
};

export function TaskItem({ task }: TaskItemProps) {
  const today = getLocalToday();
  const overdue = isOverdue(task,today);

  const {mutate,isPending,isError} = useUpdateTaskStatus();
  
  const previousStatus = getPreviousStatus(task.status);
  const nextStatus = getNextStatus(task.status);

  return (
    <li className="task-card" data-priority={task.priority} data-overdue={overdue ? 'true' : undefined}>
      <div className="task-card__header">
        <h3 className="task-card__title">{task.title}</h3>
        <span className="task-card__badge" data-priority={task.priority}>
          {PRIORITY_LABELS[task.priority]} Öncelik
        </span>
      </div>

      <div className="task-card__body">
        {previousStatus !== null && (
        <button 
        type="button"
        className="task-card__move task-card__move--prev"
        disabled={isPending}
        aria-label={`${STATUS_LABELS[previousStatus]} durumuna taşı: ${task.title}`}
        onClick={() => mutate({id: task.id,status: previousStatus})}
        >
          &lt;
        </button>
      )}

      {task.description ? (
        <p className="task-card__description">{task.description}</p>
      ) : null}

      {nextStatus !== null && (
        <button
        type="button"
        className="task-card__move task-card__move--next"
        disabled={isPending}
        aria-label={`${STATUS_LABELS[nextStatus]} durumuna taşı: ${task.title}`}
        onClick={() => mutate({id: task.id,status: nextStatus})}
        >
          &gt;
        </button>
      )}
      </div>

      <div className="task-card__footer">
      {task.due_date && (
        <time
          className="task-card__due"
          dateTime={task.due_date}
        >
          {task.due_date}
        </time>
      )}
    
      {overdue && (
        <span className="task-card__overdue-label">
          Süresi Geçti
        </span>
      )}

      </div>

      {isError && (
        <p className="task-card__error" role="alert">
          Durum güncellenemedi.
        </p>
      )}
    </li>
  );
}