import { theme } from "@/theme";
import { PRIORITY_LABELS, type Task } from "@/types/task";
import { isOverdue } from "@/utils/isOverdue";
import { StyleSheet, Text, View } from "react-native";

type TaskCardProps = {
    task: Task,
}

export function TaskCard({task}:TaskCardProps){
    const overdue = isOverdue(task);
    const priorityPalette = theme.colors.priorities[task.priority];

    return(
        <View style={[styles.card, overdue && styles.cardOverdue]}>
            <View style={styles.header}>
                <Text style={[styles.title, overdue && styles.titleOverdue]} numberOfLines={1}>
                    {task.title}
                </Text>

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
            </View>

            {task.description ? (
                <Text style={styles.description} numberOfLines={2}>
                    {task.description}
                </Text>
            ): null}
            
            <View style={styles.footer}>
                <Text style={[styles.dateText,overdue && styles.dateOverdue]}>
                    {task.due_date}
                </Text>

                {overdue ? (
                    <View style={styles.overdueBadge}>
                        <Text style={styles.overdueBadgeText}>Süresi Geçti</Text>
                    </View>
                ): null}
            </View>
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
    description: {
        fontSize: 14,
        lineHeight: 20,
        color: theme.colors.textMuted
    },
    footer: {
        flexDirection: 'row',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 8,
        marginTop: 4,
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
})