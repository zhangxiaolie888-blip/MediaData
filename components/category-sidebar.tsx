import type { MonitorCategory } from "@/lib/types";

type CategorySidebarProps = {
  categories: MonitorCategory[];
  activeCategoryId: string;
  onSelect: (id: string) => void;
};

export function CategorySidebar({
  categories,
  activeCategoryId,
  onSelect
}: CategorySidebarProps) {
  return (
    <aside className="panel sidebar">
      <div className="sidebar__header">
        <span className="sidebar__eyebrow">Monitor Workspace</span>
        <h1 className="sidebar__title">内容监控分类</h1>
        <p className="sidebar__hint">
          每个分类拥有独立的监控配置、采集内容与 AI 选题报告，适合按赛道或主题长期运营。
        </p>
      </div>

      <div className="sidebar__list">
        {categories.map((category) => (
          <button
            key={category.id}
            type="button"
            className={`sidebar__item ${category.id === activeCategoryId ? "is-active" : ""}`}
            onClick={() => onSelect(category.id)}
          >
            <span className="sidebar__item-title">{category.name}</span>
            <div className="sidebar__item-meta">
              <span className="sidebar__meta-pill">{category.platforms.length} 个平台</span>
              <span className="sidebar__meta-pill">
                {category.contentDays[0]?.totalCount ?? 0} 条最新内容
              </span>
            </div>
            <span className="sidebar__hint">{category.lastRunAt}</span>
          </button>
        ))}
      </div>

      <div className="sidebar__footer">
        <button type="button" className="ghost-button">
          + 新建分类
        </button>
        <p className="sidebar__hint">
          原型阶段默认展示两个预置分类，后续可扩展为可编辑列表与真实创建流程。
        </p>
      </div>
    </aside>
  );
}
