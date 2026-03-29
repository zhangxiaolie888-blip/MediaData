import type { ContentDay } from "@/lib/types";

type DateRailProps = {
  days: ContentDay[];
  value: string;
  onChange: (date: string) => void;
};

export function DateRail({ days, value, onChange }: DateRailProps) {
  return (
    <div className="date-rail" aria-label="日期轨道">
      {days.map((day) => (
        <button
          key={day.date}
          type="button"
          className={`date-card ${day.date === value ? "is-active" : ""}`}
          onClick={() => onChange(day.date)}
        >
          <div className="date-card__top">
            <strong>{day.date}</strong>
            <span className="date-card__badge">{day.heatLabel}</span>
          </div>
          <div className="date-card__meta">
            <span>{day.weekLabel}</span>
            <span>{day.totalCount} 条内容</span>
          </div>
          <span className="date-card__report">
            {day.hasReport ? "已生成 AI 报告" : "尚未生成报告"}
          </span>
        </button>
      ))}
    </div>
  );
}
