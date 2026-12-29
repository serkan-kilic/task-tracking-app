import { theme } from "@/theme";
import { ReportStats } from "@/utils/reportStats"
import { StyleSheet, Text, View } from "react-native";

export type ReportSummaryProps = {
    stats: Pick<ReportStats, "total" | "completionRate" | "onTimeRate">;
}

function formatRate(rate: number | null):string{
    if(rate === null){
        return "-";
    }
    return `%${Math.round(rate*100)}`;
}

export function ReportSummary({stats}: ReportSummaryProps){
    return(
        <View style={styles.row}>
            <View style={styles.card}>
                <Text style={styles.label} numberOfLines={2}>
                    Toplam görev
                </Text>
                <Text style={styles.value}>{stats.total}</Text>
            </View>

            <View style={styles.card}>
                <Text style={styles.label} numberOfLines={2}>
                    Tamamlanma oranı
                </Text>
                <Text style={styles.value}>{formatRate(stats.completionRate)}</Text>
            </View>

            <View style={styles.card}>
                <Text style={styles.label} numberOfLines={2}>
                    Zamanında tamamlanma
                </Text>
                <Text style={styles.value}>{formatRate(stats.onTimeRate)}</Text>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        gap: 10,
    },
    card: {
        flex: 1,
        justifyContent: 'space-between',
        backgroundColor: theme.colors.surface,
        borderColor: theme.colors.border,
        borderWidth: 1,
        borderRadius: theme.radius.md,
        padding: 12,
        gap: 6,
    },
    label: {
        fontSize: 12,
        color: theme.colors.textMuted,
    },
    value: {
        fontSize: 20,
        fontWeight: '700',
        color: theme.colors.text,
        fontVariant: ["tabular-nums"],
    },
})