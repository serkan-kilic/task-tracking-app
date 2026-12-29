import { PriorityBarChart } from "@/components/PriorityBarChart";
import { ReportSummary } from "@/components/ReportSummary";
import { StatusPieChart } from "@/components/StatusPieChart";
import { useTasks } from "@/hooks/useTasks";
import { theme } from "@/theme";
import { getLocalToday } from "@/utils/date";
import { reportStats } from "@/utils/reportStats";
import { useMemo } from "react";
import { ActivityIndicator, RefreshControl, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Reports(){
    const {data, isPending, isError, error, refetch, isRefetching} = useTasks();

    const stats = useMemo(() => {
        if(!data || data.length === 0){
            return null;
        }
        return reportStats(data, getLocalToday());
    }, [data]);

    const refreshControl = (
        <RefreshControl
        refreshing={isRefetching}
        onRefresh={() => {void refetch()}}
        tintColor={theme.colors.accent}
        colors={[theme.colors.accent]}
        />
    );

    if(isPending){
        return(
            <SafeAreaView edges={['top']} style={styles.container}>
                <Text style={styles.screenTitle}>Raporlar</Text>
                <View style={styles.centered}>
                    <ActivityIndicator size='large' color={theme.colors.accent} />
                    <Text style={styles.mutedText}>Raporlar yükleniyor...</Text>
                </View>
            </SafeAreaView>
        )
    }

    if(isError){
        return(
            <SafeAreaView edges={['top']} style={styles.container}>
                <Text style={styles.screenTitle}>Raporlar</Text>
                <View style={styles.centered}>
                    <Text style={styles.errorText}>{error.message}</Text>
                </View>
            </SafeAreaView>
        )
    }

    if(!stats || stats.total === 0) {
        return (
            <SafeAreaView edges={['top']} style={styles.container}>
                <Text style={styles.screenTitle}>Raporlar</Text>
                <ScrollView
                contentContainerStyle={[styles.scrollContent, styles.emptyScroll]}
                refreshControl={refreshControl}
                >
                    <Text style={styles.mutedText}>Henüz raporlanacak görev yok.</Text>
                </ScrollView>
            </SafeAreaView>
        )
    }

    return(
        <SafeAreaView edges={['top']} style={styles.container}>
                <Text style={styles.screenTitle}>Raporlar</Text>
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                refreshControl={refreshControl}
                showsVerticalScrollIndicator={false}
            >
                <ReportSummary stats={stats} />
                <StatusPieChart slices={stats.slices} />
                <PriorityBarChart byPriority={stats.byPriority} />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    screenTitle:{
        fontSize: 24,
        fontWeight: '700',
        color: theme.colors.text,
        paddingHorizontal: 16,
        paddingTop: 8,
        paddingBottom: 12,
    },
    scrollContent: {
        paddingHorizontal: 16,
        paddingBottom: 24,
        gap: 16,
    },
    emptyScroll: {
        flexGrow: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    centered: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 24,
        gap: 10,
    },
    mutedText: {
        fontSize: 15,
        color: theme.colors.textMuted,
        textAlign: 'center',
    },
    errorText: {
        fontSize: 15,
        fontWeight: '600',
        color: theme.colors.overdue.alert,
        textAlign: 'center',
    },
})