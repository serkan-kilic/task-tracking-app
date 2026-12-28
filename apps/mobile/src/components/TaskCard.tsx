import { useDeleteTask } from "@/hooks/useDeleteTask";
import { useUpdateTaskStatus } from "@/hooks/useUpdateTaskStatus";
import { theme } from "@/theme";
import { PRIORITY_LABELS, type Task } from "@/types/task";
import { isOverdue } from "@/utils/isOverdue";
import { getNextStatus, getPreviousStatus } from "@/utils/taskStatus";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";

type TaskCardProps = {
    task: Task,
    onEdit: (task: Task) => void;
}

export function TaskCard({task,onEdit}:TaskCardProps){
    const overdue = isOverdue(task);
    const priorityPalette = theme.colors.priorities[task.priority];
    const statusPalette = theme.colors.statuses[task.status];

    const { mutate: updateStatusMutate,
        isPending: updateStatusIsPending,
        isError: updateStatusIsError
    } = useUpdateTaskStatus();
    
    const {
        mutate: deleteMutate,
        isPending: isDeleting,
        isError: isDeleteError
    } = useDeleteTask();
    
    const isBusy = updateStatusIsPending || isDeleting;

    const prevStatus = getPreviousStatus(task.status);
    const nextStatus = getNextStatus(task.status);


    return(
        <View style={[styles.card, overdue && styles.cardOverdue]}>
            <View style={styles.header}>
                <Text style={[styles.title, overdue && styles.titleOverdue]} numberOfLines={2}>
                    {task.title}
                </Text>

                <View style={styles.actions}>
                    <Pressable
                    disabled={isBusy}
                    onPress={() => onEdit(task)}
                    style={({pressed}) => [
                        styles.iconBtn,
                        isBusy && styles.arrowBtnDisabled,
                        pressed && !isBusy && styles.arrowBtnPressed,
                    ]}
                    >
                        <Ionicons name="create-outline" size={20} color={theme.colors.textMuted} />
                    </Pressable>

                    <Pressable
                    disabled={isBusy}
                    onPress={() => deleteMutate(task.id)}
                    style={({pressed}) => [
                        styles.iconBtn,
                        isBusy && styles.arrowBtnDisabled,
                        pressed && !isBusy && styles.arrowBtnPressed,
                    ]}
                    >
                        <Ionicons name="trash-outline" size={20} color={theme.colors.overdue.alert} />
                    </Pressable>
                </View>
            </View>

            {task.description ? (
                <Text style={styles.description} numberOfLines={2}>
                    {task.description}
                </Text>
            ): null}
            
            <View style={styles.footer}>
                <View style={styles.footerMeta}>
                    <View style={[
                    styles.badge,
                        {
                            backgroundColor: priorityPalette.soft,
                            borderColor: priorityPalette.border,
                        }
                    ]}
                    >
                        <Text style={[styles.badgeText, {color: priorityPalette.text}]}>
                            {PRIORITY_LABELS[task.priority]}
                        </Text>
                    </View>
                    <Text style={[styles.dateText,overdue && styles.dateOverdue]}>
                        {task.due_date}
                    </Text>

                    {overdue ? (
                        <View style={styles.overdueBadge}>
                            <Text style={styles.overdueBadgeText}>Süresi Geçti</Text>
                        </View>
                    ): null}
                </View>

                {(prevStatus||nextStatus) ? (
                <View style={styles.arrows}>
                    {prevStatus ? (
                        <Pressable 
                        disabled={isBusy}
                        onPress={() => updateStatusMutate({id: task.id, status: prevStatus})}
                        style={({pressed}) => [
                            styles.arrowBtn,
                            {
                                backgroundColor: overdue
                                  ? theme.colors.surfaceMuted
                                  : statusPalette.soft,
                                borderColor: overdue ? theme.colors.border : statusPalette.border,
                            }
                            ,
                            isBusy && styles.arrowBtnDisabled,
                            pressed && !isBusy && styles.arrowBtnPressed
                        ]}
                        >
                            <Ionicons name="arrow-back" size={20} color={overdue ? theme.colors.text: statusPalette.text} />
                        </Pressable>
                    ): null}

                    {nextStatus ? (
                        <Pressable
                        disabled={isBusy}
                        onPress={() => updateStatusMutate({id: task.id, status: nextStatus})}
                        style={({pressed}) => [
                            styles.arrowBtn,
                            {
                                backgroundColor: overdue
                                  ? theme.colors.surfaceMuted
                                  : statusPalette.soft,
                                borderColor: overdue ? theme.colors.border : statusPalette.border,
                            }
                            ,
                            isBusy && styles.arrowBtnDisabled,
                            pressed && !isBusy && styles.arrowBtnPressed,
                        ]}
                        >
                            <Ionicons name="arrow-forward" size={20} color={overdue ? theme.colors.text: statusPalette.text} />
                        </Pressable>
                    ): null}
                </View>
            ): null}
            </View>
            {updateStatusIsError ? (
                <Text style={styles.statusErrorText}>Durum güncellenemedi</Text>
            ): null}

            {isDeleteError ? (
                <Text style={styles.statusErrorText}>Görev silinemedi</Text>
            ): null}
        </View>    
    )
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: theme.colors.surface,
        borderColor: theme.colors.border,
        borderWidth: 1,
        borderRadius: theme.radius.md,
        padding: 14,
        gap: 8,
    },
    cardOverdue: {
        backgroundColor: theme.colors.overdue.background,
        borderColor: theme.colors.overdue.border,
        borderLeftWidth: 4,
        borderLeftColor: theme.colors.overdue.borderAccent,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 8,
    },
    title:{
        flex: 1,
        fontSize: 16,
        fontWeight: '600',
        color: theme.colors.text,
    },
    titleOverdue: {
        color: theme.colors.overdue.text,
    },
    actions: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 2
    },
    iconBtn: {
        width: 38,
        height: 38,
        borderRadius: theme.radius.sm,
        alignItems: 'center',
        justifyContent: 'center',
    },
    description: {
        fontSize: 14,
        lineHeight: 20,
        color: theme.colors.textMuted
    },
    footer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 8,
        marginTop: 4,
    },
    footerMeta: {
        flexDirection: 'row',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 8,
        flex: 1,
    },
    badge: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: theme.radius.sm,
        borderWidth: 1,
    },
    badgeText: {
        fontSize: 12,
        fontWeight: '600',
    },
    dateText: {
        fontSize: 12,
        color: theme.colors.textMuted,
    },
    dateOverdue: {
        color: theme.colors.overdue.alert,
        fontWeight: '600',
    },
    overdueBadge: {
        backgroundColor: theme.colors.overdue.badgeBackground,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: theme.radius.sm,
    },
    overdueBadgeText: {
        fontSize: 11,
        fontWeight: '700',
        color: theme.colors.overdue.badgeText
    },
    arrows: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    arrowBtn: {
        width: 42,
        height: 42,
        borderRadius: theme.radius.md,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: theme.colors.surfaceMuted,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    arrowBtnPressed:{
        opacity: 0.75,
    },
    arrowBtnDisabled: {
        opacity: 0.45,
    },
    statusErrorText: {
        fontSize: 12,
        fontWeight: '600',
        color: theme.colors.overdue.alert,
    },
})