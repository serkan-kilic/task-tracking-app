import { supabase } from "../lib/supabase"
import type { Task, TaskStatus } from "../types/task"
import { getEndDateForStatus } from "../utils/date";

export async function getTasks(): Promise<Task[]> {
    const {data,error} = await supabase.from('tasks').select('*').order("created_at", {ascending: false});

    if(error){
        throw error;
    }

    return data as Task[];
}

export async function updateTaskStatus(id:number,status:TaskStatus):Promise<Task> {
    const {data,error} = await supabase
    .from('tasks')
    .update({
        status,
        end_date: getEndDateForStatus(status)
    })
    .eq("id",id)
    .select()
    .single();

    if(error){
        throw error;
    }

    return data;
}