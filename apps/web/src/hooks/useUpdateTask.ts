import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { TaskFormValues } from "../schemas/task";
import { updateTask } from "../api/tasks";
import { TASKS_QUERY_KEY } from "../lib/queryKeys";

export type UpdateTaskVariables = {
    id: number,
    values: TaskFormValues
}

export function useUpdateTask(){
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: ({id,values}: UpdateTaskVariables) => updateTask(id,values),
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: TASKS_QUERY_KEY});
        },
    });
}