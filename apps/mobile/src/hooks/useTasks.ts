import { useQuery } from "@tanstack/react-query";
import { getTasks } from "../api/tasks";
import { TASKS_QUERY_KEY } from "../lib/queryKeys";

export function useTasks() {
    return useQuery({
        queryKey: TASKS_QUERY_KEY,
        queryFn: getTasks,
    })
}