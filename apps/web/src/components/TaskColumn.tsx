import type { TaskFormState, TaskFormValues } from "../schemas/task";
import { STATUS_LABELS, type Task, type TaskStatus } from "../types/task"
import { TaskForm } from "./TaskForm";
import { TaskItem } from "./TaskItem";


type TaskColumnProps = {
    status: TaskStatus;
    tasks: Task[];
    isSelected: boolean;
    onToggle: () => void; 
    editingTaskId: number | null;
    isUpdatingTask: boolean;
    updateTaskError?: string | null;
    onStartEdit: (taskId: number) => void;
    onCancelEdit: () => void;
    onUpdateTask: (id:number, values: TaskFormValues) => void;
    isCreatingInTodo: boolean;
    isCreatingTask:boolean;
    createTaskError?: string | null;
    onStartCreate: () => void;
    onCancelCreate: () => void;
    onCreateTask: (values: TaskFormValues) => void;
}

const EMPTY_TASK_FORM: TaskFormState = {
  title: "",
  description: "",
  due_date: "",
  priority: "low",
};

export function TaskColumn({status,tasks,isSelected,onToggle,editingTaskId,isUpdatingTask,updateTaskError,onStartEdit,onCancelEdit,onUpdateTask,isCreatingInTodo
    ,isCreatingTask,createTaskError,onStartCreate,onCancelCreate,onCreateTask}: TaskColumnProps){
    const showCreateForm = status === "todo" && isCreatingInTodo;
    
    return(
        <section className={isSelected ? "column column--selected" : "column"} data-status={status}>
            <div className="column__header">
                <button type="button" aria-pressed={isSelected} onClick={onToggle} className="column__title-btn">
                    <span aria-hidden='true' className="column__indicator">{isSelected ? "✓" : "○"}</span>
                    <span className="column__title">{STATUS_LABELS[status]}</span>
                    <span className="column__count">{tasks.length}</span>
                </button>
            </div>

            {tasks.length > 0 || status === 'todo' ?(
                <ul className="column__list">
                    {status === 'todo' && (
                        <li className={showCreateForm ? 'task-card--editing' : 'column__add-item'}>
                            {showCreateForm ? (
                                <div className="column__create-slot">
                                <TaskForm
                                initialValues={EMPTY_TASK_FORM}
                                onSubmit={onCreateTask}
                                onCancel={onCancelCreate}
                                isPending={isCreatingTask}
                                serverError={createTaskError}
                                />
                                </div>
                            ): (
                                <button type="button" className="column__add-card" onClick={onStartCreate}>
                                    <span className="column__add-card-icon" aria-hidden="true"> + </span>
                                    <span>Yeni Görev</span>
                                </button>
                            )}
                        </li>
                        )
                    }

                    {tasks.length === 0 && !showCreateForm && (
                        <li className="column__empty-item">
                            <p className="column__empty">Görev Yok</p>
                        </li>
                    )}

                    {tasks.map((task) => (
                        <TaskItem 
                        key={task.id} 
                        task={task} 
                        isEditing={editingTaskId === task.id }
                        isUpdating={isUpdatingTask && editingTaskId === task.id}
                        updateError={editingTaskId === task.id ? updateTaskError : null}
                        onStartEdit={() => onStartEdit(task.id)}
                        onCancelEdit={onCancelEdit}
                        onUpdateTask={onUpdateTask}
                        />
                    ))}
                </ul>
            ): (
                <p className="column__empty">Görev Yok</p>
            )}
        </section>
    );
}