import type { TopicInsight } from "@/lib/types";

export function TopicCard({ topic }: { topic: TopicInsight }) {
  return (
    <article className="topic-card">
      <div className="topic-card__meta">
        {topic.platforms.map((platform) => (
          <span key={platform} className="chip chip--active">
            {platform}
          </span>
        ))}
        <span className="chip">热度 {topic.sourceHeat}</span>
      </div>

      <div>
        <h3>{topic.title}</h3>
        <p>{topic.summary}</p>
      </div>

      <div className="topic-card__detail">
        <strong>为什么值得做</strong>
        <p>{topic.reason}</p>
      </div>

      <div className="topic-card__detail">
        <strong>爆点与增长空间</strong>
        <p>{topic.growthPotential}</p>
      </div>

      <div className="topic-card__meta">
        {topic.keywords.map((keyword) => (
          <span key={keyword} className="chip">
            {keyword}
          </span>
        ))}
      </div>
    </article>
  );
}
