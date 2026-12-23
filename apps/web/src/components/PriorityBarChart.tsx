import { Bar, BarChart, CartesianGrid, Cell, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { ReportStats } from "../utils/reportStats"

type PriorityBarChartProps = {
    byPriority: ReportStats["byPriority"];
};

const PRIORITY_META = [
    {key: "low", label: "Düşük", color: "#fde047"},
    {key: "medium", label: "Normal", color: "#fb923c"},
    {key: "high", label: "Yüksek", color: "#ef4444"},
] as const;

export function PriorityBarChart({byPriority}: PriorityBarChartProps){
    const data = PRIORITY_META.map((item) => ({
        key: item.key,
        name: item.label,
        value: byPriority[item.key],
        color: item.color,
    }));

    const total = data.reduce((sum,item) => sum + item.value,0);

    if(total === 0){
        return(
            <section className="priority-bar-card" aria-label="Öncelik dağılımı">
                <h2 className="priority-bar-title">Öncelik Dağılımı</h2>
                <p className="priority-bar-empty">Gösterilecek görev yok.</p>
            </section>
        );
    }

    return ( 
        <section className="priority-bar-card" aria-label="Öncelik dağılımı">
            <h2 className="priority-bar-title">Öncelik Dağılımı</h2>

            <div className="priority-bar-chart">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data} accessibilityLayer>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="name" />
                        <YAxis allowDecimals={false} />
                        <Tooltip />
                        <Bar dataKey="value" name="Görev sayısı" radius={[6,6,0,0]}>
                            {data.map((entry) => (
                                <Cell key={entry.key} fill={entry.color} />
                            ))}
                            <LabelList dataKey="value" position="top" />
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>

            <ul className="priority-bar-list">
                {data.map((item) => (
                    <li key={item.key} className="priority-bar-item">
                        <span
                        className="priority-bar-dot"
                        style={{backgroundColor: item.color}}
                        aria-hidden="true"
                        />
                        <span className="priority-bar-label">{item.name}</span>
                        <strong className="priority-bar-value">{item.value}</strong>
                    </li>
                ))}
            </ul>
        </section>
    )
}