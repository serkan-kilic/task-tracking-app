import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import type { ReportStats } from "../utils/reportStats"

type StatusPieChartProps = {
    slices: ReportStats["slices"];
};

const SLICE_META = [
    {key: "done", label: "Tamamlanan", color: "#16a34a"},
    {key: "overdue", label: "Süresi geçen", color: "#dc2626"},
    {key: "inProgress", label: "Yapılıyor", color: "#2563eb" },
    {key: "todo", label: "Yapılacak", color: "#8b5cf6"}
] as const;

export function StatusPieChart({ slices }: StatusPieChartProps){
    const data = SLICE_META.map((item) => ({
        key: item.key,
        name: item.label,
        value: slices[item.key],
        color: item.color,
    }));

    const total = data.reduce((sum,item) => sum + item.value,0);
    if(total === 0){
        return ( 
            <section className="status-pie-card" aria-label="Durum dağılımı">
                <h2 className="status-pie-title">Durum Dağılımı</h2>
                <p className="status-pie-empty">Gösterilecek görev yok.</p>
            </section>
        )
    }

    return (
        <section className="status-pie-card" aria-label="Durum dağılımı">
            <h2 className="status-pie-title">Durum Dağılımı</h2>

            <div className="status-pie-chart">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart accessibilityLayer>
                        <Pie
                        data={data}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={55}
                        outerRadius={90}
                        paddingAngle={2}
                        >
                            {data.map((entry) => (
                                <Cell key={entry.key} fill={entry.color} />
                            ))}
                        </Pie>
                        <Tooltip />
                    </PieChart>
                </ResponsiveContainer>
            </div>

            <ul className="status-pie-list">
                {data.map((item) => (
                    <li key={item.key} className="status-pie-item">
                        <span 
                        className="status-pie-dot" 
                        style={{backgroundColor: item.color}} 
                        aria-hidden="true"
                        />
                        <span className="status-pie-label">{item.name}</span>
                        <strong className="status-pie-value">{item.value}</strong>
                    </li>
                ))}
            </ul>
        </section>
    )
}