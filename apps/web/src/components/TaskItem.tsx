import { PRIORITY_LABELS, type Task } from "../types/task";

type TaskItemProps = {
  task: Task;
};

export function TaskItem({ task }: TaskItemProps) {
  return (
    <li className="task-card" data-priority={task.priority}>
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
        <time className="task-card__due" dateTime={task.due_date}>
          {task.due_date}
        </time>
      </div>
    </li>
  );
}