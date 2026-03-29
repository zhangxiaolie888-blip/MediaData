import type { MonitorCategory } from "@/lib/types";

export function SettingsTab({ category }: { category: MonitorCategory }) {
  return (
    <section className="panel section-panel">
      <div className="section-header">
        <div>
          <h2 className="section-title">监控设置</h2>
          <p className="section-subtitle">
            将平台、关键词和对标博主拆成独立配置卡，方便日常运营查看和后续扩展成可编辑表单。
          </p>
        </div>
      </div>

      <div className="settings-grid">
        <article className="settings-card">
          <h2>监控平台</h2>
          <p>直接展示已启用的平台，后续可扩展为启停、采集频率和平台说明配置。</p>
          <div className="chip-wrap">
            {category.platforms.map((platform) => (
              <span key={platform} className="chip chip--active">
                {platform}
              </span>
            ))}
          </div>
        </article>

        <article className="settings-card">
          <h2>运行计划</h2>
          <div className="schedule-card">
            <div>
              <strong>每日定时运行</strong>
              <span>{category.runSchedule}</span>
            </div>
            <span className="chip chip--active">已启用</span>
          </div>
        </article>

        <article className="settings-card settings-card--wide">
          <h2>对标关键词</h2>
          <p>建议继续按“核心关键词 / 延展关键词”分组管理，便于控制采集范围和分析噪音。</p>
          {category.keywords.map((group) => (
            <div key={group.label} className="settings-block">
              <strong>{group.label}</strong>
              <div className="chip-wrap">
                {group.items.map((item) => (
                  <span key={item} className="chip">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </article>

        <article className="settings-card settings-card--wide">
          <h2>对标博主 / 账号</h2>
          <p>账号列表保留平台、定位与更新状态，后续很容易扩展为增删改和采集健康度面板。</p>
          <div className="creator-list">
            {category.creators.map((creator) => (
              <div key={creator.id} className="creator-card">
                <div>
                  <strong>{creator.name}</strong>
                  <div className="creator-card__meta">{creator.platform}</div>
                </div>
                <span className="creator-card__meta">{creator.niche}</span>
                <span className="creator-card__meta">最近更新：{creator.lastUpdated}</span>
                <span
                  className={`switch-pill ${
                    creator.enabled ? "switch-pill--on" : "switch-pill--off"
                  }`}
                >
                  {creator.enabled ? "启用中" : "已暂停"}
                </span>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
