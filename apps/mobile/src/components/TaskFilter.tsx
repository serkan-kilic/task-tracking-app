import { useTaskFilterStore } from "@/store/taskFilterStore";
import { theme } from "@/theme";
import { PRIORITY_LABELS, TASK_PRIORITIES, type TaskPriority } from "@/types/task";
import { useState } from "react";
import { Modal, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

type PriorityOption = 'all' | TaskPriority;

const SELECTABLE_TASK_PRIORITIES: PriorityOption[] = ['all', ...TASK_PRIORITIES]; 

export function TaskFilter(){
    const priority = useTaskFilterStore((s) => s.priority);
    const search = useTaskFilterStore((s) => s.search);
    const setPriority = useTaskFilterStore((s) => s.setPriority);
    const setSearch = useTaskFilterStore((s) => s.setSearch);

    const [isOpen, setIsOpen] = useState(false); //priority modali için

    return(
        <View style={styles.container}>
            <TextInput 
            value={search} 
            onChangeText={setSearch} 
            placeholder="Görev ara" 
            placeholderTextColor={theme.colors.textMuted}
            style={styles.input}
            numberOfLines={1}
            />

            <Pressable
            onPress={() => setIsOpen(true)}
            disabled={isOpen}
            style={styles.trigger}
            >
                <Text style={styles.triggerText}>
                    Öncelik: {priority === 'all' ? 'Hepsi' : PRIORITY_LABELS[priority]}
                </Text>
                <Text style={styles.triggerText}>▾</Text>
            </Pressable>
            <Modal 
            visible={isOpen}
            transparent
            animationType="fade"
            onRequestClose={() => setIsOpen(false)}
            >
                <Pressable style={styles.backdrop} onPress={() => setIsOpen(false)}>
                    <View style={styles.menu}>
                        {SELECTABLE_TASK_PRIORITIES.map((option) => {
                        const label = option === 'all' ? 'Hepsi' : PRIORITY_LABELS[option];
                        const isSelected = option === priority;

                        return(
                            <Pressable
                                key={option}
                                onPress={() => {
                                    setPriority(option);
                                    setIsOpen(false);
                                }}
                                style={[styles.option, isSelected && styles.optionSelected]}
                                >
                                    <Text style={[
                                        styles.optionText,
                                        isSelected && styles.optionTextSelected,
                                    ]}>
                                        {isSelected ? `${label} ✓` : label} 
                                    </Text>
                                </Pressable>
                            )
                        })}
                    </View>
                </Pressable>
            </Modal>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    input: {
        flex: 1,
        backgroundColor: theme.colors.surface,
        borderColor: theme.colors.border,
        borderWidth: 1,
        borderRadius: 10,
        paddingHorizontal: 12,
        paddingVertical: 10,
        color: theme.colors.text,
    },
    trigger: {
        flexDirection: 'row',
        alignItems:'center',
        justifyContent: 'space-between',
        flexShrink: 0,
        backgroundColor: theme.colors.surface,
        borderColor: theme.colors.border,
        borderWidth: 1,
        borderRadius: 10,
        paddingHorizontal: 12,
        paddingVertical: 10,
        gap: 6,
    },
    triggerText: {
        color: theme.colors.text,
    },
    backdrop: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.4)",
        justifyContent: 'center',
        padding: 16,
    },
    menu: {
        backgroundColor: theme.colors.surface,
        borderColor: theme.colors.border,
        borderWidth: 1,
        borderRadius: 12,
        padding: 6,
        gap: 4,
    },
    option: {
        paddingHorizontal: 12,
        paddingVertical: 10,
        borderRadius: 8,
    },
    optionSelected: {
        backgroundColor: theme.colors.accentSoft,
    },
    optionText: {
        color: theme.colors.text,
    },
    optionTextSelected: {
        color: theme.colors.accent,
        fontWeight: '600',
    },
})