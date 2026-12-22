import { useState, type FormEvent } from "react";
import { taskFormSchema, type TaskFormState, type TaskFormValues } from "../schemas/task"
import { PRIORITY_LABELS, TASK_PRIORITIES, type TaskPriority } from "../types/task";

function isTaskPriority(value: string):value is TaskPriority{
    return(TASK_PRIORITIES as readonly string[]).includes(value);
}

type TaskFormProps = {
    initialValues: TaskFormState;
    onSubmit: (values: TaskFormValues) => void;
    onCancel: () => void;
    isPending: boolean;
    serverError?: string | null;
}

type FormErrors = Partial<Record<keyof TaskFormState,string>>;

export function TaskForm({initialValues,onSubmit,onCancel,isPending,serverError}: TaskFormProps){
    const [values,setValues] = useState<TaskFormState>(initialValues)
    const [errors,setErrors] = useState<FormErrors>({});

    function handleFieldChange<K extends "title" | "description" | "due_date">(field: K,value: string){
        setValues((prev) => ({...prev,[field]:value}));
        if(errors[field]){
            setErrors((prev) => ({...prev,[field]: undefined}));
        }
    }

    function handlePriorityChange(value: string){
        if(!isTaskPriority(value)){
            return;
        }
        setValues((prev) => ({...prev,priority: value}));
        if(errors.priority){
            setErrors((prev) => ({...prev, priority: undefined}));
        }
    }

    function handleSubmit(e: FormEvent<HTMLFormElement>){
        e.preventDefault();

        const result = taskFormSchema.safeParse(values);
        if(!result.success){
            const nextErrors: FormErrors = {};
            for(const issue of result.error.issues){
                const field = issue.path[0] as keyof TaskFormState | undefined;
                if(field && !nextErrors[field]){
                    nextErrors[field] = issue.message;
                }
            }
            setErrors(nextErrors);
            return;
        }
        setErrors({});
        onSubmit(result.data);
    }

    return(
        <form className="task-card task-form" onSubmit={handleSubmit} noValidate>
            <div className="task-form__field">
                <label htmlFor="task-title">Başlık</label>
                <input 
                id="task-title"
                type="text"
                value={values.title}
                onChange={(e) => handleFieldChange("title",e.target.value)}
                aria-invalid={Boolean(errors.title)}
                aria-describedby={errors.title ? "task-title-error" : undefined}
                disabled={isPending} 
                />
                {errors.title && (
                    <p id="task-title-error" className="task-form__error">
                        {errors.title}
                    </p>
                )}
            </div>

            <div className="task-form__field">
                <label htmlFor="task-description">Açıklama</label>
                <textarea 
                id="task-description"
                rows={3}
                value={values.description}
                onChange={(e) => handleFieldChange("description",e.target.value)}
                aria-invalid={Boolean(errors.description)}
                aria-describedby={errors.description ? "task-description-error" : undefined}
                disabled={isPending}
                />
                {errors.description && (
                    <p id="task-description-error" className="task-form__error">
                        {errors.description}
                    </p>
                )}
            </div>

            <div className="task-form__row">
                <div className="task-form__field">
                    <label htmlFor="task-due-date">Son teslim tarihi</label>
                    <input
                    id="task-due-date"
                    type="date"
                    value={values.due_date}
                    onChange={(e) => handleFieldChange('due_date',e.target.value)}
                    aria-invalid={Boolean(errors.due_date)}
                    aria-describedby={errors.due_date ? "task-due-date-error" : undefined}
                    disabled={isPending}
                    />
                    {errors.due_date && (
                        <p id="task-due-date-error" className="task-form__error">
                            {errors.due_date}
                        </p>
                    )}
                </div>

                <div className="task-form__field">
                    <label htmlFor="task-priority">Öncelik</label>
                    <select 
                    id="task-priority"
                    value={values.priority}
                    onChange={(e) => handlePriorityChange(e.target.value)}
                    aria-invalid={Boolean(errors.priority)}
                    aria-describedby={errors.priority ? "task-priority-error" : undefined}
                    disabled={isPending}
                    >
                    {TASK_PRIORITIES.map((priority)=> (
                        <option key={priority} value={priority}>
                            {PRIORITY_LABELS[priority]}
                        </option>
                    ))}
                    </select>
                </div>
            </div>

            {serverError && <p className="task-form__error">{serverError}</p>}

            <div className="task-form__actions">
               <button type="button" onClick={onCancel} disabled={isPending}>
                Vazgeç
                </button> 
                <button type="submit" disabled={isPending}>
                    {isPending ? "Kaydediliyor..." : "Kaydet"}
                </button>
            </div>
        </form>
    )
}