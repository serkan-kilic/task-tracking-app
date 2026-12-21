import { TaskBoard } from "../components/TaskBoard";
import { TaskFilter } from "../components/TaskFilter";

export function TasksPage() {
  return (
    <section className="tasks-page">
      <div className="tasks-page__header">
        <h1 className="tasks-page__title">Görevler</h1>
        <TaskFilter />
      </div>
      <TaskBoard />
    </section>
  );
}