import type { Task } from "../types/task"

type TaskItemProps = {
    task: Task
}

export function TaskItem({task}: TaskItemProps){
    return(
        <li>
            <div>
                <h3>{task.title}</h3>
                <ul>
                    <li><span>Öncelik: </span>{task.priority}</li>
                    <li><span>Durum: </span>{task.status}</li>
                    {task.description ? (<li><span>Görev Açıklaması: </span>{task.description}</li>) : null}
                    <li><span>Son Teslim Tarihi: </span>{task.due_date}</li>
                </ul>
            </div>
        </li>
    )
}