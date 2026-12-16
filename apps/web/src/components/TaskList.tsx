import { useTasks } from "../hooks/useTasks";
import { TaskItem } from "./TaskItem";

export function TaskList(){
    const { data: tasks, isPending,isError,error } = useTasks();
    if(isPending){
        return <div>yükleniyor...</div>
    }
    if(isError){
        return <div>bir hata oluştu: {error.message}</div>
    }
    if(tasks.length === 0){
        return <div>hiç görev eklenmemiş.</div>
    }

    return(
        <ul>
            {tasks.map((task) => (
                <TaskItem key={task.id} task={task}/>
            ))}
        </ul>
    )
}