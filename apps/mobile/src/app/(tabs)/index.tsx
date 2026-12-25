import { StatusTabs } from "@/components/StatusTabs";
import { TaskCard } from "@/components/TaskCard";
import { TaskFilter } from "@/components/TaskFilter";
import { useTasks } from "@/hooks/useTasks";
import { useTaskFilterStore } from "@/store/taskFilterStore";
import { theme } from "@/theme";
import { Task, TASK_STATUSES, TaskStatus } from "@/types/task";
import { filterTasks } from "@/utils/filterTasks";
import { sortTasks } from "@/utils/sortTasks";
import { StatusBar } from "expo-status-bar"
import { useMemo, useState } from "react";
import { Text, View, StyleSheet, ActivityIndicator, FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  const {data,isPending,isError,error, refetch ,isRefetching} = useTasks();
  const priority = useTaskFilterStore((s) => s.priority);
  const search = useTaskFilterStore((s) => s.search);
  const [selectedStatus,setSelectedStatus] = useState<TaskStatus>("todo");

  const hasFilter = Boolean(search.trim() || priority !== null);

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
      renderItem={({item}) => <TaskCard task={item} />}
      contentContainerStyle={styles.listContent}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      refreshing = {isRefetching}
      onRefresh={refetch}
      ListEmptyComponent={
        <Text style={styles.infoText}>
          {hasFilter ? "Filtreye uyan görev yok": "Bu durumda görev yok"}
        </Text>
      }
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
});
