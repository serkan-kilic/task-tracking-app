import { PRIORITY_LABELS, type Task } from "../types/task";
import { getLocalToday } from "../utils/date";
import { isOverdue } from "../utils/isOverdue";

type TaskItemProps = {
  task: Task;
};

export function TaskItem({ task }: TaskItemProps) {
  const today = getLocalToday();
  const overdue = isOverdue(task,today);

  return (
    <li className="task-card" data-priority={task.priority} data-overdue={overdue ? 'true' : undefined}>
      <div className="task-card__header">
        <h3 className="task-card__title">{task.title}</h3>
        <span className="task-card__badge" data-priority={task.priority}>
          {PRIORITY_LABELS[task.priority]} Öncelik
        </span>
      </div>

      {task.description ? (
        <p className="task-card__description">{task.description}</p>
      ) : null}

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
    </li>
  );
}