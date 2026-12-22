import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { TaskFormValues } from "../schemas/task";
import { createTask } from "../api/tasks";
import { TASKS_QUERY_KEY } from "../lib/queryKeys";

export function useCreateTask(){
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (values: TaskFormValues) => createTask(values),
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: TASKS_QUERY_KEY})
        },
    });
}