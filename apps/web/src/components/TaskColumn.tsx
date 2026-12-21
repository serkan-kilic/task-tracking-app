import { STATUS_LABELS, type Task, type TaskStatus } from "../types/task"
import { TaskItem } from "./TaskItem";


type TaskColumnProps = {
    status: TaskStatus;
    tasks: Task[];
    isSelected: boolean;
    onToggle: () => void; 
}

export function TaskColumn({status,tasks,isSelected,onToggle}: TaskColumnProps){
    return(
        <section className={isSelected ? "column column--selected" : "column"} data-status={status}>
            <button type="button" aria-pressed={isSelected} onClick={onToggle} className="column__title-btn">
                <span className="column__title">{STATUS_LABELS[status]}</span>
                <span aria-hidden='true' className="column__indicator">{isSelected ? "✓" : "○"}</span>
            </button>

            {tasks.length === 0 ?(
                <p className="column__empty">Görev Yok</p>
            ) : (
                <ul className="column__list">
                    {tasks.map((task) => (
                        <TaskItem key={task.id} task={task} />
                    ))}
                </ul>
            )}
        </section>
    );
}