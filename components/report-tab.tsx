import { ReportDateCard } from "@/components/ui/report-date-card";
import { TopicCard } from "@/components/ui/topic-card";
import type { MonitorCategory, ReportView } from "@/lib/types";

type ReportTabProps = {
  category: MonitorCategory;
  selectedDate: string;
  reportView: ReportView;
  onDateChange: (date: string) => void;
  onViewChange: (view: ReportView) => void;
};

export function ReportTab({
  category,
  selectedDate,
  reportView,
  onDateChange,
  onViewChange
}: ReportTabProps) {
  const activeReport =
    category.reports.find((report) => report.date === selectedDate) ?? category.reports[0];

  const allTopics = category.reports
    .flatMap((report) => report.topics)
    .sort((a, b) => b.sourceHeat - a.sourceHeat);

  return (
    <section className="panel section-panel">
      <div className="section-header">
        <div>
          <h2 className="section-title">选题分析与报告</h2>
          <p className="section-subtitle">
            默认展示最新报告，并提供日期摘要卡片引导你优先查看最值得关注的那几天。
          </p>
        </div>
      </div>

      <div className="view-switch">
        {(["日报视图", "选题汇总"] as const).map((view) => (
          <button
            key={view}
            type="button"
            className={`view-switch__button ${reportView === view ? "is-active" : ""}`}
            onClick={() => onViewChange(view)}
          >
            {view}
          </button>
        ))}
      </div>

      <div className="report-date-rail">
        {category.reports.map((report) => (
          <ReportDateCard
            key={report.date}
            report={report}
            active={report.date === activeReport.date}
            onSelect={onDateChange}
          />
        ))}
      </div>

      {reportView === "日报视图" ? (
        <>
          <div className="report-summary-grid">
            <article className="report-summary-card">
              <span className="section-label">最新日报</span>
              <h2>{activeReport.date} AI 选题日报</h2>
              <p>{activeReport.summary}</p>
              <div className="signal-list">
                {activeReport.hotSignals.map((signal) => (
                  <div key={signal} className="signal-item">
                    热点信号：{signal}
                  </div>
                ))}
              </div>
            </article>

            <article className="report-signal-card">
              <h3>AI 洞察</h3>
              <div className="insight-list">
                {activeReport.aiInsights.map((insight) => (
                  <div key={insight} className="insight-item">
                    {insight}
                  </div>
                ))}
              </div>
            </article>
          </div>

          <div className="report-summary-grid">
            <article className="report-signal-card">
              <h3>前一天用户关注热点</h3>
              <div className="insight-list">
                {activeReport.audienceFocus.map((focus) => (
                  <div key={focus} className="insight-item">
                    {focus}
                  </div>
                ))}
              </div>
            </article>

            <article className="report-signal-card">
              <h3>选题建议数量</h3>
              <div className="signal-list">
                <div className="signal-item">分析样本：{activeReport.sampleCount} 条热门内容</div>
                <div className="signal-item">产出选题：{activeReport.topicCount} 个方向</div>
                <div className="signal-item">推荐优先看热度排名前 3 的选题卡</div>
              </div>
            </article>
          </div>

          <div className="topic-grid">
            {activeReport.topics.map((topic) => (
              <TopicCard key={topic.id} topic={topic} />
            ))}
          </div>
        </>
      ) : (
        <>
          <div className="topic-toolbar">
            <span className="chip chip--active">最近 {category.reports.length} 天选题汇总</span>
            <span className="chip">按来源热度排序</span>
            <span className="chip">可用于周会排题与内容复盘</span>
          </div>

          <div className="topic-grid">
            {allTopics.map((topic) => (
              <TopicCard key={topic.id} topic={topic} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
