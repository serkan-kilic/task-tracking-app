import type { ReportStats } from "../utils/reportStats";

type ReportSummaryProps = {
  stats: Pick<ReportStats, "total" | "completionRate" | "onTimeRate">;
};

function formatRate(rate: number | null): string {
  if (rate === null) return "—";
  return `%${Math.round(rate * 100)}`;
}

export function ReportSummary({ stats }: ReportSummaryProps) {
  return (
    <section className="report-summary" aria-label="Rapor özeti">
      <article className="report-summary-card">
        <span className="report-summary-label">Toplam görev</span>
        <strong className="report-summary-value">{stats.total}</strong>
      </article>

      <article className="report-summary-card">
        <span className="report-summary-label">Tamamlama oranı</span>
        <strong className="report-summary-value">
          {formatRate(stats.completionRate)}
        </strong>
      </article>

      <article className="report-summary-card">
        <span className="report-summary-label">Süresinde tamamlama oranı</span>
        <strong className="report-summary-value">
          {formatRate(stats.onTimeRate)}
        </strong>
      </article>
    </section>
  );
}