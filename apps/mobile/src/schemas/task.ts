import { z } from "zod";
import { TASK_PRIORITIES, type TaskPriority } from "../types/task";

export type TaskFormState = {
    title: string,
    description: string,
    due_date: string,
    priority: TaskPriority
};

export const taskFormSchema = z.object({
    title: z
    .string({error: 'Başlık zorunludur.'})
    .trim()
    .min(1, {error: 'Başlık boş olamaz.'})
    .max(100, {error: 'Başlık en fazla 100 karakter olabilir.'}),

    description: z
    .string()
    .trim()
    .transform((val) => (val.length === 0 ? null : val))
    .nullable()
    .default(null),

    due_date: z.iso.date({
        error: 'Geçerli bir son teslim tarihi girin (YYYY-MM-DD).'
    }),

    priority: z.enum(TASK_PRIORITIES, {error:'Geçerli bir öncelik seçin.'})
})

export type TaskFormValues = z.infer<typeof taskFormSchema>;