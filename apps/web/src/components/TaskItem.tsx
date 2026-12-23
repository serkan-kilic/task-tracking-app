import { useDeleteTask } from "../hooks/useDeleteTask";
import { useUpdateTaskStatus } from "../hooks/useUpdateTaskStatus";
import type { TaskFormValues } from "../schemas/task";
import { PRIORITY_LABELS, STATUS_LABELS, type Task } from "../types/task";
import { getLocalToday } from "../utils/date";
import { isOverdue } from "../utils/isOverdue";
import { getNextStatus, getPreviousStatus } from "../utils/taskStatus";
import { TaskForm } from "./TaskForm";

type TaskItemProps = {
  task: Task;
  isEditing: boolean;
  isUpdating: boolean;
  updateError?: string | null;
  onStartEdit: () => void;
  onCancelEdit: () => void;
  onUpdateTask: (id:number,values: TaskFormValues) => void;
};

function taskToFormState(task: Task){
  return{
    title: task.title,
    description: task.description ?? "",
    due_date: task.due_date,
    priority: task.priority,
  }
}

export function TaskItem({ task,isEditing,isUpdating,updateError,onStartEdit,onCancelEdit,onUpdateTask }: TaskItemProps) {
  const today = getLocalToday();
  const overdue = isOverdue(task,today);

  const {mutate: updateStatusMutate,
    isPending: updateStatusIsPending,
    isError: updateStatusIsError
  } = useUpdateTaskStatus();
  const {mutate: deleteMutate,
    isPending: deleteIsPending,
    isError: delteIsError
  } = useDeleteTask();
  
  const previousStatus = getPreviousStatus(task.status);
  const nextStatus = getNextStatus(task.status);

  if(isEditing){
    return (
      <li className="task-card--editing">
        <TaskForm
        initialValues={taskToFormState(task)}
        onSubmit={(values: TaskFormValues) => onUpdateTask(task.id,values)}
        onCancel={onCancelEdit}
        isPending={isUpdating}
        serverError={updateError}
        />
      </li>
    )
  }

  return (
    <li className="task-card" data-priority={task.priority} data-overdue={overdue ? 'true' : undefined}>
      <div className="task-card__header">
        <h3 className="task-card__title">{task.title}</h3>
        <span className="task-card__badge" data-priority={task.priority}>
          {PRIORITY_LABELS[task.priority]} Öncelik
        </span>
      </div>

      <div className="task-card__body">
      {task.description ? (
        <p className="task-card__description">{task.description}</p>
      ) : null}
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

      <div className="task-card__actions">
        {previousStatus !== null && (
        <button 
        type="button"
        className="task-card__move task-card__move--prev"
        disabled={updateStatusIsPending || deleteIsPending}
        aria-label={`${STATUS_LABELS[previousStatus]} durumuna taşı: ${task.title}`}
        onClick={() => updateStatusMutate({id: task.id,status: previousStatus})}
        >
          &lt;
        </button>
      )}

        <button
        type="button"
        className="task-card__action"
        onClick={onStartEdit}
        disabled= {deleteIsPending}
        aria-label={`Görev düzenle: ${task.title}`}
        >
          Düzenle
        </button>
        <button
        type="button"
        className="task-card__action task-card__action--danger"
        onClick={() => deleteMutate(task.id)}
        disabled={deleteIsPending}
        aria-label={`Görev sil: ${task.title}`}
        >
          Sil
        </button>

        {nextStatus !== null && (
        <button
        type="button"
        className="task-card__move task-card__move--next"
        disabled={updateStatusIsPending || deleteIsPending}
        aria-label={`${STATUS_LABELS[nextStatus]} durumuna taşı: ${task.title}`}
        onClick={() => updateStatusMutate({id: task.id,status: nextStatus})}
        >
          &gt;
        </button>
      )}
      </div>

      {updateStatusIsError && (
        <p className="task-card__error" role="alert">
          Durum güncellenemedi.
        </p>
      )}

      {delteIsError && (
        <p className="task-card__error" role="alert">
          Görev silinemedi.
        </p>
      )}
    </li>
  );
}