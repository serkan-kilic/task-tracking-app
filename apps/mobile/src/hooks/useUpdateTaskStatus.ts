import { useMutation, useQueryClient } from "@tanstack/react-query"
import type { TaskStatus } from "../types/task"
import { updateTaskStatus } from "../api/tasks";
import { TASKS_QUERY_KEY } from "../lib/queryKeys";

export type UpdateTaskStatusVariables = {
    id: number,
    status: TaskStatus
}

export function useUpdateTaskStatus(){
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({id, status}: UpdateTaskStatusVariables) => updateTaskStatus(id,status),
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: TASKS_QUERY_KEY});
        }
    })
}