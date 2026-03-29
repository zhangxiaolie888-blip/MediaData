import type { MonitorCategory } from "@/lib/types";

export function CategoryOverview({ category }: { category: MonitorCategory }) {
  return (
    <section className="panel overview">
      <div className="overview__header">
        <div className="overview__title-wrap">
          <span className="section-label">当前监控分类</span>
          <h2 className="overview__title">{category.name}</h2>
          <p className="overview__description">{category.description}</p>
        </div>

        <div className="run-card">
          <span className="section-label">系统运行</span>
          <strong>{category.lastRunAt}</strong>
          <span>{category.runSchedule}</span>
        </div>
      </div>

      <div className="metric-grid">
        {category.summaryMetrics.map((metric) => (
          <article key={metric.label} className="metric-card">
            <span className="metric-card__label">{metric.label}</span>
            <span className="metric-card__value">{metric.value}</span>
            <span className="metric-card__hint">{metric.hint}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
