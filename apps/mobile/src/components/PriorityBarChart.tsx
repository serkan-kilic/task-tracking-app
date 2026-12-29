import { theme } from "@/theme";
import { ReportStats } from "@/utils/reportStats"
import { StyleSheet, Text, View } from "react-native";
import { BarChart } from "react-native-gifted-charts";

export type PriorityBarChartProps ={
    byPriority: ReportStats["byPriority"];
};

const PRIORITY_META = [
    {
        key: "low",
        label: "Düşük",
        color: theme.colors.priorities.low.border,
    },
    {
        key: "medium",
        label: "Normal",
        color: theme.colors.priorities.medium.border,
    },
    {
        key: "high",
        label: "Yüksek",
        color: theme.colors.priorities.high.border,
    },
] as const satisfies readonly {
    key: keyof ReportStats["byPriority"];
    label: string;
    color: string;
}[];

export function PriorityBarChart({byPriority}: PriorityBarChartProps){
    const items = PRIORITY_META.map((meta) => ({
        ...meta,
        value: byPriority[meta.key],
    }));

    const total = items.reduce((sum,item) => sum + item.value, 0);
    if(total === 0){
        return(
            <View style={styles.card}>
                <Text style={styles.title}>Öncelik Dağılımı</Text>
                <Text style={styles.emptyText}>Gösterilecek görev yok.</Text>
            </View>
        );
    }

    const rawMax = Math.max(...items.map((item) => item.value), 1);
    const noOfSection = rawMax <= 4 ? rawMax : 4 ;
    const maxValue = Math.ceil(rawMax/ noOfSection)*noOfSection; 

    const chartData = items.map((item) => ({
        value: item.value,
        label: item.label,
        frontColor: item.color,
    }));

    return (
        <View style={styles.card}>
            <Text style={styles.title}>Öncelik Dağılımı</Text>

            <View style={styles.chartWrap}>
                <BarChart
                data={chartData}
                barWidth={36}
                spacing={28}
                roundedTop
                noOfSections={noOfSection}
                maxValue={maxValue}
                yAxisThickness={0}
                xAxisThickness={1}
                xAxisColor={theme.colors.border}
                yAxisTextStyle={styles.axisText}
                xAxisLabelTextStyle={styles.axisText}
                disableScroll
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
    );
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
    chartWrap: {
        alignItems: 'center',
        paddingVertical: 4,
    },
    axisText: {
        fontSize: 11,
        color: theme.colors.textMuted,
    },
    legend: {
        gap: 8,
    },
    legendRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 8,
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
});