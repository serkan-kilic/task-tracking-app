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
        <section>
            <button type="button" aria-pressed={isSelected} onClick={onToggle}>
                <span>{STATUS_LABELS[status]}</span>
                <span aria-hidden='true'>{isSelected ? "✓" : "○"}</span>
            </button>

            {tasks.length === 0 ?(
                <p>Görev Yok</p>
            ) : (
                <ul>
                    {tasks.map((task) => (
                        <TaskItem key={task.id} task={task} />
                    ))}
                </ul>
            )}
        </section>
    );
}