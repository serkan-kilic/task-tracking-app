import { StatusTabs } from "@/components/StatusTabs";
import { TaskCard } from "@/components/TaskCard";
import { TaskFilter } from "@/components/TaskFilter";
import { TaskFormModal } from "@/components/TaskFormModal";
import { useCreateTask } from "@/hooks/useCreateTask";
import { useTasks } from "@/hooks/useTasks";
import { useUpdateTask } from "@/hooks/useUpdateTask";
import { type TaskFormState, type TaskFormValues } from "@/schemas/task";
import { useTaskFilterStore } from "@/store/taskFilterStore";
import { theme } from "@/theme";
import { Task, TASK_STATUSES, TaskStatus } from "@/types/task";
import { filterTasks } from "@/utils/filterTasks";
import { sortTasks } from "@/utils/sortTasks";
import { Ionicons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar"
import { useMemo, useState } from "react";
import { Text, View, StyleSheet, ActivityIndicator, FlatList, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const EMPTY_FORM: TaskFormState ={
  title: "",
  description: "",
  priority: "low",
  due_date: "", 
};

function taskToFormState(task: Task): TaskFormState {
  return{
    title: task.title,
    description: task.description ?? "",
    due_date: task.due_date,
    priority: task.priority,
  };
}

function NewTaskCard({onPress}: { onPress: () => void}){
  return (
    <Pressable
    onPress={onPress}
    style={({pressed}) => [
      styles.newTaskCard,
      pressed && styles.newTaskCardPressed,
    ]}
    >
      <Ionicons name="add" size={20} color={theme.colors.statuses.todo.text} />
      <Text style={styles.newTaskCardText}>Yeni görev</Text>
    </Pressable>
  )
}

export default function Index() {
  const {data,isPending,isError,error, refetch ,isRefetching} = useTasks();

  const priority = useTaskFilterStore((s) => s.priority);
  const search = useTaskFilterStore((s) => s.search);

  const [selectedStatus,setSelectedStatus] = useState<TaskStatus>("todo");

  const hasFilter = Boolean(search.trim() || priority !== 'all');

  const {counts,visibleTasks} = useMemo(() => {
    const tasks = data ?? [];
    const filtered = filterTasks(tasks,priority,search);

    const nextCounts = TASK_STATUSES.reduce((acc, status) =>{
      acc[status] = 0;
      return acc;
    }, {} as Record<TaskStatus,number>);

    for( const task of filtered) {
      nextCounts[task.status] += 1;
    }

    const inStatus = filtered.filter((task) => task.status === selectedStatus);
    return {counts: nextCounts, visibleTasks: sortTasks(inStatus)};
  },
  [data,priority,search,selectedStatus]);

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const {
    mutate: createTask,
    isPending: isCreating,
    error: createError,
    reset: resetCreate,
  } = useCreateTask();

  function handleOpenCreate(){
    resetCreate();
    setIsCreateOpen(true);
  }

  function handleCloseCreate(){
    setIsCreateOpen(false);
    resetCreate();
  }

  function handleCreate(values: TaskFormValues){
    createTask(values, {
      onSuccess: () => {
        setIsCreateOpen(false);
      }
    })
  }

  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const {
    mutate: updateTask,
    isPending: isUpdating,
    error: updateError,
    reset: resetUpdate,
  } = useUpdateTask();

  function handleStartEdit(task: Task){
    resetUpdate();
    setEditingTask(task);
  }

  function handleCloseEdit(){
    setEditingTask(null);
    resetUpdate();
  }

  function handleUpdate(values: TaskFormValues){
    if(!editingTask){
      return;
    }

    updateTask(
      {id: editingTask.id, values},
      {
        onSuccess: () => {
          setEditingTask(null);
        }
      }
    )
  }

  const createServerError = createError instanceof Error ? createError.message : null;
  const updateServerError = updateError instanceof Error ? updateError.message : null;

  if(isError){
    return(
      <SafeAreaView style={styles.center} edges={['top']}>
        <Text style={styles.infoText}>{error.message}</Text>
      </SafeAreaView>
    );
  }
  if(isPending){
    return(
    <SafeAreaView style={styles.center} edges={['top']}>
      <ActivityIndicator color={theme.colors.accent} />
      <Text style={styles.infoText}>Görevler Yükleniyor...</Text>
    </SafeAreaView>
    );
  }
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar style="dark" />

      <View style={styles.header}>
        <Text style={styles.title}>Görevler</Text>
      </View>

      <View style={styles.filterGroup}>
        <TaskFilter />
        <StatusTabs
        value={selectedStatus}
        counts={counts}
        onChange={setSelectedStatus}
        />
      </View>

      <FlatList
      data={visibleTasks}
      keyExtractor={(task) => String(task.id)}
      renderItem={({item}) => <TaskCard task={item} onEdit={handleStartEdit} />}
      contentContainerStyle={styles.listContent}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      refreshing = {isRefetching}
      onRefresh={refetch}
      ListEmptyComponent={
        <Text style={styles.infoText}>
          {hasFilter ? "Filtreye uyan görev yok": "Bu durumda görev yok"}
        </Text>
      }
      ListHeaderComponent={
        selectedStatus === "todo" ? (
          <NewTaskCard onPress={handleOpenCreate} />
        ) : undefined
      }
      />
      <TaskFormModal
      visible={isCreateOpen}
      title="Yeni görev"
      initialValues={EMPTY_FORM}
      onSubmit={handleCreate}
      onClose={handleCloseCreate}
      isPending={isCreating}
      serverError={createServerError}
      />

      <TaskFormModal
      visible={editingTask !== null}
      title="Görevi düzenle"
      initialValues={editingTask ? taskToFormState(editingTask): EMPTY_FORM}
      onSubmit={handleUpdate}
      onClose={handleCloseEdit}
      isPending={isUpdating}
      serverError={updateServerError}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    paddingHorizontal: 16,
  },
  center: {
    flex: 1,
    backgroundColor: theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  header: {
    paddingTop: 12,
    paddingBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: theme.colors.text,
  },
  filterGroup: {
    gap: 12,
    marginBottom: 4,
  },
  listContent: {
    paddingTop: 12,
    paddingBottom: 24,
  },
  separator: {
    height: 12,
  },
  infoText: {
    fontSize: 15,
    color: theme.colors.textMuted,
    textAlign: 'center',
    marginTop: 24,
  },
  newTaskCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 12,
    borderRadius: theme.radius.md,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: theme.colors.statuses.todo.border,
    backgroundColor: theme.colors.statuses.todo.soft,
  },
  newTaskCardPressed: {
    opacity: 0.8,
  },
  newTaskCardText: {
    fontSize: 15,
    fontWeight: '600',
    color: theme.colors.statuses.todo.text,
  },
});
