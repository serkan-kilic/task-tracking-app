import { theme } from "@/theme";
import { ReportStats } from "@/utils/reportStats"
import { StyleSheet, Text, View } from "react-native";
import { PieChart } from "react-native-gifted-charts"

export type StatusPieChartProps ={
    slices: ReportStats["slices"]
};

const SLICE_META = [
    {
        key: "done",
        label: "Tamamlandı",
        color: theme.colors.statuses.done.border,
    },
    {
        key: "overdue",
        label: "Süresi geçen",
        color: theme.colors.overdue.borderAccent,
    },
    {
        key: "inProgress",
        label: "Yapılıyor",
        color: theme.colors.statuses.in_progress.border,
    },
    {
        key: "todo",
        label: "Yapılacak",
        color: theme.colors.statuses.todo.border,
    },
] as const satisfies readonly {
    key: keyof ReportStats["slices"];
    label: string;
    color: string;
}[];

export function StatusPieChart({slices}: StatusPieChartProps){
    const items = SLICE_META.map((meta) => ({
        ...meta,
        value: slices[meta.key] ?? 0,
    }));

    const total = items.reduce((sum,item) => sum + item.value, 0);
    if(total === 0){
        return (
            <View style={styles.card}>
                <Text style={styles.title}>Durum Dağılımı</Text>
                <Text style={styles.emptyText}>Gösterilecek görev yok.</Text>
            </View>
        );
    }

    const chartData = items.filter((item) => item.value > 0).map((item) => ({value: item.value, color: item.color}));

    return(
        <View style={styles.card}>
            <Text style={styles.title}>Durum Dağılımı</Text>

            <View style={styles.chartWrap}>
                <PieChart
                data={chartData}
                donut
                radius={85}
                innerRadius={52}
                centerLabelComponent={() => (
                    <View style={styles.centerLabel}>
                        <Text style={styles.centerValue}>{total}</Text>
                        <Text style={styles.centerCaption}>Toplam</Text>
                    </View>
                )}
                />
            </View>

            <View style={styles.legend}>
                {items.map((item) => (
                    <View key={item.key} style={styles.legendRow}>
                        <View style={styles.legendLeft}>
                            <View style={[styles.dot, {backgroundColor: item.color}]} />
                            <Text style={styles.legendLabel}>{item.label}</Text>
                        </View>
                        <Text style={styles.legendValue}>{item.value}</Text>
                    </View>
                ))}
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
        padding: 16,
        gap: 14,
    },
    title: {
        fontSize: 16,
        fontWeight: '700',
        color: theme.colors.text,
    },
    emptyText: {
        fontSize: 14,
        color: theme.colors.textMuted,
        paddingVertical: 12,
    },
    chartWrap:{
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 4,
    },
    centerLabel: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    centerValue: {
        fontSize: 20,
        fontWeight: '700',
        color: theme.colors.text,
    },
    centerCaption: {
        fontSize: 11,
        color: theme.colors.textMuted,
    },
    legend: {
        gap: 8,
    },
    legendRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    legendLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    dot: {
        width: 10,
        height: 10,
        borderRadius: 999,
    },
    legendLabel: {
        fontSize: 14,
        color: theme.colors.text,
    },
    legendValue: {
        fontSize: 14,
        fontWeight: '600',
        color: theme.colors.text,
    },
})