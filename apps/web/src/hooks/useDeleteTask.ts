import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteTask } from "../api/tasks";
import { TASKS_QUERY_KEY } from "../lib/queryKeys";

export function useDeleteTask(){
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: number) => deleteTask(id),
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: TASKS_QUERY_KEY})
        }
    })
}