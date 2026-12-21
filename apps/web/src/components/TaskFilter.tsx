import { useTaskFilterStore } from "../store/taskFilterStore";
import { PRIORITY_LABELS, TASK_PRIORITIES, type TaskPriority } from "../types/task";
import type { ChangeEvent } from "react";

function isTaskPriority(value: string): value is TaskPriority {
  return TASK_PRIORITIES.some((p) => p === value);
}

export function TaskFilter() {
  const priority = useTaskFilterStore((s) => s.priority);
  const search = useTaskFilterStore((s) => s.search);
  const setPriority = useTaskFilterStore((s) => s.setPriority);
  const setSearch = useTaskFilterStore((s) => s.setSearch);

  function handlePriorityChange(event: ChangeEvent<HTMLSelectElement>) {
    const value = event.target.value;
    if (value === "all") {
      setPriority("all");
    } else if (isTaskPriority(value)) {
      setPriority(value);
    }
  }

  return (
    <div className="task-filter">
      <select
        className="task-filter__select"
        value={priority}
        onChange={handlePriorityChange}
        aria-label="Önceliğe göre filtrele"
      >
        <option value="all">Öncelik: Hepsi</option>
        {TASK_PRIORITIES.map((p) => (
          <option key={p} value={p}>
            {PRIORITY_LABELS[p]}
          </option>
        ))}
      </select>

      <input
        className="task-filter__input"
        type="text"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Görev ara..."
        aria-label="Görev ara"
      />
    </div>
  );
}