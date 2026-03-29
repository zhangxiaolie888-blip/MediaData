import { ContentCard } from "@/components/ui/content-card";
import { DateRail } from "@/components/ui/date-rail";
import { PlatformFilter } from "@/components/ui/platform-filter";
import type { MonitorCategory, Platform } from "@/lib/types";

type ContentTabProps = {
  category: MonitorCategory;
  platform: Platform;
  selectedDate: string;
  onPlatformChange: (platform: Platform) => void;
  onDateChange: (date: string) => void;
};

export function ContentTab({
  category,
  platform,
  selectedDate,
  onPlatformChange,
  onDateChange
}: ContentTabProps) {
  const activeDay =
    category.contentDays.find((item) => item.date === selectedDate) ?? category.contentDays[0];

  const visibleItems =
    platform === "全部"
      ? activeDay.items
      : activeDay.items.filter((item) => item.platform === platform);

  return (
    <section className="panel section-panel">
      <div className="section-header">
        <div>
          <h2 className="section-title">内容</h2>
          <p className="section-subtitle">
            先按平台切换，再通过日期卡片快速定位高价值采集日；默认展示最新一天内容。
          </p>
        </div>
      </div>

      <PlatformFilter
        value={platform}
        options={["全部", ...category.platforms]}
        onChange={onPlatformChange}
      />

      <DateRail days={category.contentDays} value={activeDay.date} onChange={onDateChange} />

      {visibleItems.length > 0 ? (
        <div className="content-list">
          {visibleItems.map((item) => (
            <ContentCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          当前日期下没有匹配该平台的内容，建议切换到“全部”或查看其他日期。
        </div>
      )}
    </section>
  );
}
