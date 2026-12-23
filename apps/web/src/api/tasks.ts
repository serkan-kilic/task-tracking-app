import { supabase } from "../lib/supabase"
import type { TaskFormValues } from "../schemas/task";
import type { Task, TaskStatus } from "../types/task"
import { getEndDateForStatus } from "../utils/date";

export async function getTasks(): Promise<Task[]> {
    const {data,error} = await supabase.from('tasks').select('*').order("created_at", {ascending: false});

    if(error){
        throw error;
    }

    return data as Task[];
}

export async function createTask(values: TaskFormValues): Promise<Task> {
    const {data,error} = await supabase.from('tasks').insert({
        title: values.title,
        description: values.description,
        due_date: values.due_date,
        priority: values.priority})
        .select()
        .single();

    if(error){
        throw error;
    }
    return data;
}

export async function updateTask(id: number,values: TaskFormValues): Promise<Task> {
    const {data,error} = await supabase.from('tasks').update({
        title: values.title,
        description: values.description,
        due_date: values.due_date,
        priority: values.priority
    })
    .eq('id',id)
    .select()
    .single();

    if(error){
        throw error;
    }

    return data;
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

export async function deleteTask(id:number): Promise<Task> {
    const { data, error } = await supabase
    .from('tasks')
    .delete()
    .eq('id',id)
    .select()
    .single();

    if(error){
        throw error;
    }

    return data;
}