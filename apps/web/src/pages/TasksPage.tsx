import { TaskBoard } from "../components/TaskBoard";
import { TaskFilter } from "../components/TaskFilter";

export function TasksPage(){
    return(
        <section>
            <h1>Görevler</h1>
            <TaskFilter />
            <TaskBoard />
        </section>
    )
}