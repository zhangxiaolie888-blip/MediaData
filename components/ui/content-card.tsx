import type { MonitorContentItem } from "@/lib/types";

export function ContentCard({ item }: { item: MonitorContentItem }) {
  return (
    <article className="content-card">
      <div className="content-card__meta">
        <span>{item.platform}</span>
        <span>{item.author}</span>
        <span>{item.publishedAt}</span>
      </div>

      <div className="content-card__title-row">
        <h3 className="content-card__title">{item.title}</h3>
        <span className={`status-badge ${item.isTrending ? "status-badge--hot" : "status-badge--watch"}`}>
          {item.isTrending ? "热门池" : "观察中"}
        </span>
      </div>

      <p className="content-card__summary">{item.summary}</p>

      <div className="content-card__tags">
        {item.matchedKeywords.map((keyword) => (
          <span key={keyword} className="content-tag">
            {keyword}
          </span>
        ))}
      </div>

      <div className="content-card__footer">
        <span>热度 {item.heat}</span>
        <span>AI 摘要已生成</span>
        <a href={item.url} target="_blank" rel="noreferrer">
          查看源内容
        </a>
      </div>
    </article>
  );
}
