export type Platform = "全部" | "抖音" | "小红书" | "微博" | "B站";

export type ActivePlatform = Exclude<Platform, "全部">;

export type WorkspaceTab = "内容" | "选题分析与报告" | "监控设置";

export type ReportView = "日报视图" | "选题汇总";

export type SummaryMetric = {
  label: string;
  value: string;
  hint: string;
};

export type Creator = {
  id: string;
  name: string;
  platform: ActivePlatform;
  niche: string;
  lastUpdated: string;
  enabled: boolean;
};

export type KeywordGroup = {
  label: string;
  items: string[];
};

export type MonitorContentItem = {
  id: string;
  title: string;
  summary: string;
  platform: ActivePlatform;
  author: string;
  publishedAt: string;
  heat: number;
  matchedKeywords: string[];
  isTrending: boolean;
  url: string;
};

export type ContentDay = {
  date: string;
  weekLabel: string;
  totalCount: number;
  heatLabel: string;
  hasReport: boolean;
  items: MonitorContentItem[];
};

export type TopicInsight = {
  id: string;
  title: string;
  summary: string;
  reason: string;
  growthPotential: string;
  platforms: ActivePlatform[];
  keywords: string[];
  sourceHeat: number;
};

export type DailyReport = {
  date: string;
  summary: string;
  sampleCount: number;
  topicCount: number;
  hotSignals: string[];
  audienceFocus: string[];
  aiInsights: string[];
  topics: TopicInsight[];
};

export type MonitorCategory = {
  id: string;
  name: string;
  description: string;
  lastRunAt: string;
  runSchedule: string;
  platforms: ActivePlatform[];
  keywords: KeywordGroup[];
  creators: Creator[];
  summaryMetrics: SummaryMetric[];
  contentDays: ContentDay[];
  reports: DailyReport[];
};
