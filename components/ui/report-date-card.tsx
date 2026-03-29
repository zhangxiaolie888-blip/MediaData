import type { DailyReport } from "@/lib/types";

type ReportDateCardProps = {
  report: DailyReport;
  active: boolean;
  onSelect: (date: string) => void;
};

export function ReportDateCard({ report, active, onSelect }: ReportDateCardProps) {
  return (
    <button
      type="button"
      className={`report-date-card ${active ? "is-active" : ""}`}
      onClick={() => onSelect(report.date)}
    >
      <div className="report-date-card__top">
        <strong>{report.date}</strong>
        <span className="chip chip--active">{report.topicCount} 个选题</span>
      </div>
      <div className="report-date-card__meta">
        <span>{report.sampleCount} 条样本</span>
        <span>热门内容前 10</span>
      </div>
      <p>{report.summary}</p>
    </button>
  );
}
