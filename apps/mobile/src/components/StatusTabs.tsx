import { theme } from "@/theme"
import { STATUS_LABELS, TASK_STATUSES, type TaskStatus } from "@/types/task"
import { Pressable, StyleSheet, Text, View } from "react-native"

type StatusTabsProps ={
    value: TaskStatus,
    counts: Record<TaskStatus, number>,
    onChange: (status: TaskStatus) => void
}

export function StatusTabs({value,counts,onChange}: StatusTabsProps){
    return (
        <View style={styles.container}>
            {TASK_STATUSES.map((status) => {
                const isSelected = status === value;
                const statusTheme = theme.colors.statuses[status];
                return (
                    <Pressable
                    key={status}
                    onPress={()=> onChange(status)}
                    style={[styles.tab, 
                        isSelected && {
                            backgroundColor: statusTheme.soft,
                            borderColor: statusTheme.border
                        },
                    ]}
                    >
                        <Text
                        numberOfLines={1}
                        style={[
                            styles.label,
                            isSelected && {color: statusTheme.text, fontWeight:'600'},
                        ]}>
                            {STATUS_LABELS[status]}
                        </Text>

                        <View
                        style= {[
                            styles.badge,
                            isSelected && {backgroundColor: statusTheme.header}
                        ]}>
                            <Text
                            style={[
                                styles.badgeText,
                                isSelected && { color: statusTheme.text, fontWeight: '600'}
                            ]}>
                                {counts[status]}
                            </Text>
                        </View>
                    </Pressable>
                )
            })}
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 4,
        gap: 8,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: theme.colors.border,
        backgroundColor: theme.colors.surfaceMuted,
    },
    tab: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        paddingHorizontal: 7,
        paddingVertical: 9,
        borderRadius: 10,
        borderWidth: 1,
        backgroundColor: 'transparent',
        borderColor: 'transparent',
    },
    label: {
        fontSize: 12,
        color: theme.colors.textMuted,
        flexShrink: 1,
    },
    badge: {
        minWidth: 20,
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 999,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: theme.colors.surface,
    },
    badgeText: {
        fontSize: 11,
        fontWeight: '600',
        color: theme.colors.textMuted,
    },
})