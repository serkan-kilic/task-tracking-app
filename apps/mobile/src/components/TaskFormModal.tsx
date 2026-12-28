import { taskFormSchema,type TaskFormState,type TaskFormValues } from "@/schemas/task"
import { theme } from "@/theme";
import { PRIORITY_LABELS, TASK_PRIORITIES, TaskPriority } from "@/types/task";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { KeyboardAvoidingView, Modal } from "react-native";
import DateTimePicker, { type DateTimePickerEvent} from '@react-native-community/datetimepicker';

export type TaskFormModalProps = {
    visible: boolean,
    title: string,
    initialValues: TaskFormState,
    onSubmit: (values: TaskFormValues) => void,
    onClose: () => void,
    isPending?: boolean,
    serverError?: string | null; 
}

export function TaskFormModal({visible,...props}:TaskFormModalProps) {
    return (
        <Modal
        visible = {visible}
        transparent
        animationType="slide"
        onRequestClose={props.isPending ? undefined : props.onClose}
        >
            {visible ? <TaskFormSheet {...props} /> : null}
        </Modal>
    )
} 

type FormFieldKey = "title"|"description"|"priority"|"due_date";
type FieldErrors = Partial<Record<FormFieldKey, string>>;

function parseDateString(value?: string | null): Date{
    if(!value){
        return new Date();
    }
    const [y, m, d] = value.split('-').map(Number);
    if(!y || !m || !d){
        return new Date();
    }
    const parsed = new Date(y, m-1,d);
    return Number.isNaN(parsed.getTime()) ? new Date(): parsed;
}

function formatDateString(date: Date): string{
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2,"0");
    const d = String(date.getDate()).padStart(2,"0");
    return `${y}-${m}-${d}`;
}

function TaskFormSheet({
    title,
    initialValues,
    onSubmit,
    onClose,
    isPending = false,
    serverError,
}: Omit<TaskFormModalProps, 'visible'>) {
    const [values,setValues] = useState<TaskFormState>(initialValues);
    const [fieldErrors,setFieldErrors] = useState<FieldErrors>({});
    const [showDateTimePicker,setShowDateTimePicker] = useState(false);

    function handleChange<K extends FormFieldKey>(key: K, next: TaskFormState[K]){
        setValues((prev) => ({...prev, [key]: next}));
        if(fieldErrors[key]){
            setFieldErrors((prev) => {
                const nextErrors = {...prev};
                delete nextErrors[key];
                return nextErrors;
            })
        }
    }

    function handleSave(){
        const result = taskFormSchema.safeParse(values);
        if(!result.success){
            const nextErrors: FieldErrors = {};
            for(const issue of result.error.issues){
                const key = issue.path[0] as FormFieldKey | undefined;
                if(key && !nextErrors[key]) {
                    nextErrors[key] = issue.message;
                }
            }
            setFieldErrors(nextErrors);
            return;
        }

        setFieldErrors({});
        onSubmit(result.data)
    }

    function handleDateChange(event: DateTimePickerEvent, selectedDate?: Date){
        if(Platform.OS === 'android'){
            setShowDateTimePicker(false);
        }
        if(event.type === "set" && selectedDate){
            handleChange('due_date',formatDateString(selectedDate));
        }
    }
    return(
        <KeyboardAvoidingView
        style={styles.keyboardWrap}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <Pressable
            style={styles.backdrop}
            onPress={isPending ? undefined : onClose}
            />

            <View style={styles.sheet}>
                <View style={styles.sheetHeader}>
                    <Text style={styles.sheetTitle}>{title}</Text>
                    <Pressable
                    onPress={onClose}
                    disabled={isPending}
                    hitSlop={10}
                    style={styles.closeBtn}
                    >
                        <Ionicons name="close" size={22} color={theme.colors.text} />
                    </Pressable>
                </View>
                <ScrollView
                contentContainerStyle={styles.scrollContent}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
                >
                    <View style={styles.fieldGroup}>
                        <Text style={styles.label}>Başlık</Text>
                        <TextInput
                        value={values.title}
                        onChangeText={(text) => handleChange("title",text)}
                        placeholder="Görev Başlığı"
                        placeholderTextColor={theme.colors.textMuted}
                        editable={!isPending}
                        style={[styles.input, fieldErrors.title && styles.inputError]}
                        />
                        {fieldErrors.title ? (
                            <Text style={styles.errorText}>{fieldErrors.title}</Text>
                        ): null}
                    </View>

                    <View style={styles.fieldGroup}>
                        <Text style={styles.label}>Açıklama</Text>
                        <TextInput
                        value={values.description ?? ""}
                        onChangeText={(text) => handleChange('description',text)}
                        placeholder="Açıklama"
                        placeholderTextColor={theme.colors.textMuted}
                        editable={!isPending}
                        multiline
                        textAlignVertical="top"
                        style={[
                            styles.input,
                            styles.multilineInput,
                            fieldErrors.description && styles.inputError
                        ]}
                        />
                        {fieldErrors.description ? (
                            <Text style={styles.errorText}>{fieldErrors.description}</Text>
                        ): null}
                    </View>

                    <View style={styles.fieldGroup}>
                        <Text style={styles.label}>Öncelik</Text>
                        <View style={styles.priorityRow}>
                            {TASK_PRIORITIES.map((priority: TaskPriority) =>{
                                const selected = values.priority === priority;
                                const palette = theme.colors.priorities[priority];
                                return(
                                    <Pressable
                                    key={priority}
                                    disabled={isPending}
                                    onPress={()=>handleChange("priority",priority)}
                                    style={[
                                        styles.priorityBtn,
                                        {
                                            backgroundColor: selected ? palette.soft : theme.colors.surface,
                                            borderColor: selected ? palette.border : theme.colors.border,
                                        },
                                    ]}
                                    >
                                        <Text 
                                        style={[
                                            styles.priorityText,
                                            {color: selected ? palette.text : theme.colors.textMuted },
                                        ]}
                                        >
                                            {PRIORITY_LABELS[priority]}
                                        </Text>
                                    </Pressable>
                                );
                            })}
                        </View>
                        {fieldErrors.priority ? (
                            <Text style={styles.errorText}>{fieldErrors.priority}</Text>
                        ): null}
                    </View>

                    <View style={styles.fieldGroup}>
                        <Text style={styles.label}>Son teslim tarihi</Text>

                        <View style={styles.dateRow}>
                            <Pressable 
                            disabled={isPending}
                            onPress={()=>setShowDateTimePicker((prev) => !prev)}
                            style={[
                                styles.input,
                                styles.dateBtn,
                                fieldErrors.due_date && styles.inputError,
                            ]}
                            >
                                <Ionicons 
                                name="calendar-outline"
                                size={18}
                                color={values.due_date ? theme.colors.text : theme.colors.textMuted}
                                />
                                <Text 
                                style={[
                                    styles.dateBtnText,
                                    !values.due_date && styles.datePlaceholder,
                                ]} 
                                >
                                    {values.due_date || "Tarih seç"}
                                </Text>
                            </Pressable>

                            {values.due_date ? (
                                <Pressable
                                disabled={isPending}
                                onPress={() => {
                                    handleChange("due_date","");
                                    setShowDateTimePicker(false);
                                }}
                                hitSlop={8}
                                style={styles.clearDateBtn}
                                >
                                    <Ionicons name="close-circle" size={20} color={theme.colors.textMuted} />
                                </Pressable>
                            ): null}
                        </View>
                        {showDateTimePicker ? (
                            Platform.OS === 'ios' ? (
                                <View style={styles.pickerWrap}>
                                    <DateTimePicker
                                    value={parseDateString(values.due_date)}
                                    mode="date"
                                    display="spinner"
                                    onChange={handleDateChange}
                                    />
                                    <Pressable
                                    onPress={() => setShowDateTimePicker(false)}
                                    style={styles.pickerDoneBtn}
                                    >
                                        <Text style={styles.pickerDoneText}>Tamam</Text>
                                    </Pressable>
                                </View>
                            ) : (
                                <DateTimePicker
                                value={parseDateString(values.due_date)}
                                mode="date"
                                display="default"
                                onChange={handleDateChange}
                                />
                            )
                        ): null}

                        {fieldErrors.due_date ? (
                            <Text style={styles.errorText}>{fieldErrors.due_date}</Text>
                        ): null}
                    </View>
                    {serverError ?(
                        <Text style={styles.serverErrorText}>{serverError}</Text>
                    ): null}

                    <Pressable
                    disabled={isPending}
                    onPress={handleSave}
                    style={({pressed}) => [
                        styles.submitBtn,
                        isPending && styles.submitBtnDisabled,
                        pressed && !isPending && styles.submitBtnPressed,
                    ]}
                    >
                        <Text style={styles.submitBtnText}>
                            {isPending ? 'Kaydediliyor...' : 'Kaydet'}
                        </Text>
                    </Pressable>
                </ScrollView>
            </View>
        </KeyboardAvoidingView>
    )
}

const styles = StyleSheet.create({
    keyboardWrap: {
        flex: 1,
        justifyContent: 'flex-end',
    },
    backdrop: {
        ...StyleSheet.absoluteFill,
        backgroundColor: "rgba(15,23,42, 0.45)",
    },
    sheet: {
        maxHeight: "88%",
        backgroundColor: theme.colors.surface,
        borderTopLeftRadius: 16,
        borderTopRightRadius: 16,
        borderTopWidth: 1,
        borderColor: theme.colors.border,
    },
    sheetHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 18,
        paddingTop: 16,
        paddingBottom: 12,
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.border,
    },
    sheetTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: theme.colors.text,
    },
    closeBtn:{
        width: 36,
        height: 36,
        borderRadius: 999,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: theme.colors.surfaceMuted,
    },
    scrollContent: {
        padding: 18,
        gap: 14,
        paddingBottom: 28,
    },
    fieldGroup:{
        gap: 8,
    },
    label: {
        fontSize: 13,
        fontWeight: '600',
        color: theme.colors.text,
    },
    input: {
        borderWidth: 1,
        borderColor: theme.colors.border,
        borderRadius: theme.radius.md,
        paddingHorizontal: 12,
        paddingVertical: 11,
        fontSize: 15,
        color: theme.colors.text,
        backgroundColor: theme.colors.background,
    },
    multilineInput: {
        minHeight: 88,
    },
    inputError: {
        borderColor: theme.colors.overdue.alert,
    },
    errorText: {
        fontSize: 12,
        color: theme.colors.overdue.alert,
    },
    priorityRow: {
        flexDirection: 'row',
        gap: 8,
    },
    priorityBtn: {
        flex: 1,
        paddingVertical: 11,
        borderRadius: theme.radius.md,
        borderWidth: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    priorityText: {
        fontSize: 13,
        fontWeight: '600',
    },
    dateRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    dateBtn: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    dateBtnText: {
        fontSize: 15,
        color: theme.colors.text,
    },
    datePlaceholder: {
        color: theme.colors.textMuted,
    },
    clearDateBtn: {
        padding: 6,
        alignItems: 'center',
        justifyContent: 'center',
    },
    pickerWrap: {
        marginTop: 4,
        borderWidth: 1,
        borderColor: theme.colors.border,
        borderRadius: theme.radius.md,
        backgroundColor: theme.colors.background,
        overflow: 'hidden',
    },
    pickerDoneBtn: {
        paddingVertical: 10,
        alignItems: 'center',
        borderTopWidth: 1,
        borderTopColor: theme.colors.border,
    },
    pickerDoneText: {
        fontSize: 14,
        fontWeight: '600',
        color: theme.colors.accent,
    },
    serverErrorText: {
        fontSize: 13,
        fontWeight: '600',
        color: theme.colors.overdue.alert,
    },
    submitBtn: {
        marginTop: 4,
        paddingVertical: 14,
        borderRadius: theme.radius.md,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: theme.colors.accent,
    },
    submitBtnPressed: {
        opacity: 0.85
    },
    submitBtnDisabled: {
        opacity: 0.5
    },
    submitBtnText: {
        fontSize: 15,
        fontWeight: '700',
        color: "#FFFFFF",
    },
}) 