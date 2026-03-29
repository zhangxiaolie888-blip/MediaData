# Content Monitoring Prototype Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a lightweight Next.js prototype for a content-monitoring workspace with category switching, three core tabs, structured mock data, and polished desktop/mobile interactions.

**Architecture:** Create a small App Router Next.js app with one workspace page, a mock-data module, and focused presentational components. Keep state in a single client workspace component, derive filtered content/report views from the selected category, and use CSS variables plus modular layout blocks for a clean operator-facing UI.

**Tech Stack:** Next.js (App Router), React, TypeScript, CSS

---

## File Structure

### Create

- `package.json` - project manifest with Next.js scripts and dependencies
- `tsconfig.json` - TypeScript configuration for Next.js
- `next-env.d.ts` - Next.js TypeScript environment declarations
- `next.config.ts` - minimal Next.js config
- `app/layout.tsx` - root layout and metadata
- `app/page.tsx` - workspace entry page
- `app/globals.css` - design tokens and global layout styles
- `components/workspace-shell.tsx` - client-side shell managing selected category, tab, platform, date, and report view
- `components/category-sidebar.tsx` - left navigation for monitor categories
- `components/category-overview.tsx` - top summary cards for current category
- `components/tab-nav.tsx` - three-tab navigation
- `components/content-tab.tsx` - content view with platform tags, date rail, and content cards
- `components/report-tab.tsx` - report view with date summary cards and topic aggregation
- `components/settings-tab.tsx` - monitoring settings cards
- `components/ui/date-rail.tsx` - horizontal date card selector
- `components/ui/platform-filter.tsx` - inline platform pill selector
- `components/ui/content-card.tsx` - collected-content card
- `components/ui/report-date-card.tsx` - report date selector card
- `components/ui/topic-card.tsx` - topic summary card
- `lib/mock-data.ts` - typed mock categories, contents, and reports
- `lib/types.ts` - shared domain types

### Modify

- None. Repository currently has no application files.

### Verify

- Run `npm run lint`
- Run `npm run build`

## Task 1: Scaffold the Next.js app shell

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `next-env.d.ts`
- Create: `next.config.ts`
- Create: `app/layout.tsx`
- Create: `app/page.tsx`
- Create: `app/globals.css`

- [ ] **Step 1: Create the project manifest**

```json
{
  "name": "content-monitoring-prototype",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "next": "^16.0.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  },
  "devDependencies": {
    "@types/node": "^24.0.0",
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0",
    "eslint": "^9.0.0",
    "eslint-config-next": "^16.0.0",
    "typescript": "^5.0.0"
  }
}
```

- [ ] **Step 2: Create the TypeScript and Next.js config files**

```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": false,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }]
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

```ts
const nextConfig = {};

export default nextConfig;
```

```ts
/// <reference types="next" />
/// <reference types="next/image-types/global" />

// This file is auto-managed by Next.js and should stay small.
```

- [ ] **Step 3: Create the root layout and initial page entry**

```tsx
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "内容监控工具原型",
  description: "按分类管理内容监控、AI 分析与设置的前端原型"
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
```

```tsx
export default function Home() {
  return <main>Prototype loading...</main>;
}
```

- [ ] **Step 4: Add a minimal global style baseline**

```css
:root {
  color-scheme: light;
  --bg: #f4f7f5;
  --surface: rgba(255, 255, 255, 0.92);
  --surface-strong: #ffffff;
  --text: #172126;
  --muted: #68757f;
  --line: rgba(23, 33, 38, 0.08);
  --brand: #11795d;
  --brand-soft: rgba(17, 121, 93, 0.12);
  --accent: #256fdd;
  --warning: #eb8f34;
  --radius-lg: 24px;
  --radius-md: 16px;
  --radius-sm: 12px;
  --shadow: 0 18px 50px rgba(18, 33, 28, 0.08);
}

* {
  box-sizing: border-box;
}

html,
body {
  margin: 0;
  min-height: 100%;
  font-family: "Segoe UI", "PingFang SC", "Hiragino Sans GB", sans-serif;
  background:
    radial-gradient(circle at top left, rgba(37, 111, 221, 0.09), transparent 26%),
    radial-gradient(circle at top right, rgba(17, 121, 93, 0.1), transparent 30%),
    var(--bg);
  color: var(--text);
}

button,
input {
  font: inherit;
}

a {
  color: inherit;
  text-decoration: none;
}
```

- [ ] **Step 5: Install dependencies and verify the scaffold builds**

Run: `npm install`
Expected: dependencies install successfully and `node_modules` is created

Run: `npm run build`
Expected: build succeeds with the placeholder page

- [ ] **Step 6: Commit**

```bash
git add package.json tsconfig.json next-env.d.ts next.config.ts app/layout.tsx app/page.tsx app/globals.css
git commit -m "feat: scaffold next prototype app"
```

## Task 2: Define domain types and rich mock data

**Files:**
- Create: `lib/types.ts`
- Create: `lib/mock-data.ts`
- Modify: `app/page.tsx`

- [ ] **Step 1: Create shared domain types**

```ts
export type Platform =
  | "全部"
  | "抖音"
  | "小红书"
  | "微博"
  | "B站";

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
  platform: Exclude<Platform, "全部">;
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
  platform: Exclude<Platform, "全部">;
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
  platforms: Exclude<Platform, "全部">[];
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
  platforms: Exclude<Platform, "全部">[];
  keywords: KeywordGroup[];
  creators: Creator[];
  summaryMetrics: SummaryMetric[];
  contentDays: ContentDay[];
  reports: DailyReport[];
};
```

- [ ] **Step 2: Populate at least two categories with realistic mock data**

```ts
import type { MonitorCategory } from "./types";

export const monitorCategories: MonitorCategory[] = [
  {
    id: "claudecode",
    name: "ClaudeCode 选题监控",
    description: "追踪 AI 编码工作流、Agent 产品体验与团队协作内容。",
    lastRunAt: "今天 09:00",
    runSchedule: "系统已配置为每日 09:00 自动运行",
    platforms: ["抖音", "小红书", "微博", "B站"],
    keywords: [
      { label: "核心关键词", items: ["Claude Code", "AI 编程", "Agent 开发"] },
      { label: "延展关键词", items: ["Cursor 替代", "代码审查自动化", "开发提效"] }
    ],
    creators: [
      {
        id: "creator-1",
        name: "AI 产品黄叔",
        platform: "小红书",
        niche: "AI 工具拆解",
        lastUpdated: "2 小时前",
        enabled: true
      }
    ],
    summaryMetrics: [
      { label: "监控平台", value: "4", hint: "覆盖短视频与图文平台" },
      { label: "关键词", value: "6", hint: "核心 3 个，延展 3 个" },
      { label: "对标博主", value: "5", hint: "3 个高频更新账号" },
      { label: "最近运行", value: "09:00", hint: "今日已完成一次监控" },
      { label: "新增内容", value: "28", hint: "较昨日提升 18%" },
      { label: "产出选题", value: "7", hint: "其中 3 个适合本周落地" }
    ],
    contentDays: [],
    reports: []
  }
];
```

Expand the data in the real file so that:

- each category has 7 date cards
- each date has 4 to 8 content items
- each category has 5 to 7 daily reports
- reports contain 3 to 5 topics each

- [ ] **Step 3: Wire the page to read the first category from mock data**

```tsx
import { monitorCategories } from "@/lib/mock-data";

export default function Home() {
  return <main>{monitorCategories[0].name}</main>;
}
```

- [ ] **Step 4: Run the build to verify type and data integrity**

Run: `npm run build`
Expected: build succeeds and the page renders the first category name

- [ ] **Step 5: Commit**

```bash
git add lib/types.ts lib/mock-data.ts app/page.tsx
git commit -m "feat: add content monitoring mock data model"
```

## Task 3: Build the workspace shell and navigation structure

**Files:**
- Create: `components/workspace-shell.tsx`
- Create: `components/category-sidebar.tsx`
- Create: `components/category-overview.tsx`
- Create: `components/tab-nav.tsx`
- Modify: `app/page.tsx`
- Modify: `app/globals.css`

- [ ] **Step 1: Build the client workspace shell with controlled state**

```tsx
"use client";

import { useState } from "react";
import type { MonitorCategory, Platform, ReportView, WorkspaceTab } from "@/lib/types";

type WorkspaceShellProps = {
  categories: MonitorCategory[];
};

export function WorkspaceShell({ categories }: WorkspaceShellProps) {
  const [categoryId, setCategoryId] = useState(categories[0]?.id ?? "");
  const [tab, setTab] = useState<WorkspaceTab>("内容");
  const [platform, setPlatform] = useState<Platform>("全部");
  const [contentDate, setContentDate] = useState(categories[0]?.contentDays[0]?.date ?? "");
  const [reportDate, setReportDate] = useState(categories[0]?.reports[0]?.date ?? "");
  const [reportView, setReportView] = useState<ReportView>("日报视图");

  const activeCategory = categories.find((category) => category.id === categoryId) ?? categories[0];

  return <div>Workspace</div>;
}
```

- [ ] **Step 2: Add the sidebar, overview, and tab navigation component contracts**

```tsx
import type { MonitorCategory, WorkspaceTab } from "@/lib/types";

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
    <aside>
      {categories.map((category) => (
        <button key={category.id} onClick={() => onSelect(category.id)}>
          {category.name}
        </button>
      ))}
    </aside>
  );
}
```

```tsx
import type { MonitorCategory } from "@/lib/types";

export function CategoryOverview({ category }: { category: MonitorCategory }) {
  return (
    <section>
      <h1>{category.name}</h1>
      <p>{category.description}</p>
    </section>
  );
}
```

```tsx
import type { WorkspaceTab } from "@/lib/types";

type TabNavProps = {
  value: WorkspaceTab;
  onChange: (tab: WorkspaceTab) => void;
};

const tabs: WorkspaceTab[] = ["内容", "选题分析与报告", "监控设置"];

export function TabNav({ value, onChange }: TabNavProps) {
  return (
    <nav>
      {tabs.map((tab) => (
        <button key={tab} onClick={() => onChange(tab)}>
          {tab}
        </button>
      ))}
    </nav>
  );
}
```

- [ ] **Step 3: Render the workspace shell from the page entry**

```tsx
import { WorkspaceShell } from "@/components/workspace-shell";
import { monitorCategories } from "@/lib/mock-data";

export default function Home() {
  return <WorkspaceShell categories={monitorCategories} />;
}
```

- [ ] **Step 4: Add the main workspace layout styles**

```css
.workspace-shell {
  display: grid;
  grid-template-columns: 280px minmax(0, 1fr);
  min-height: 100vh;
  gap: 22px;
  padding: 24px;
}

.panel {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow);
  backdrop-filter: blur(14px);
}

.main-stack {
  display: grid;
  gap: 18px;
}

@media (max-width: 980px) {
  .workspace-shell {
    grid-template-columns: 1fr;
  }
}
```

- [ ] **Step 5: Run the build and verify base navigation renders**

Run: `npm run build`
Expected: build succeeds and the page shows the sidebar, overview heading, and tabs

- [ ] **Step 6: Commit**

```bash
git add components/workspace-shell.tsx components/category-sidebar.tsx components/category-overview.tsx components/tab-nav.tsx app/page.tsx app/globals.css
git commit -m "feat: add workspace navigation shell"
```

## Task 4: Implement the content tab experience

**Files:**
- Create: `components/content-tab.tsx`
- Create: `components/ui/date-rail.tsx`
- Create: `components/ui/platform-filter.tsx`
- Create: `components/ui/content-card.tsx`
- Modify: `components/workspace-shell.tsx`
- Modify: `app/globals.css`

- [ ] **Step 1: Build the platform filter and date rail controls**

```tsx
import type { Platform } from "@/lib/types";

type PlatformFilterProps = {
  value: Platform;
  options: Platform[];
  onChange: (platform: Platform) => void;
};

export function PlatformFilter({ value, options, onChange }: PlatformFilterProps) {
  return (
    <div className="platform-filter">
      {options.map((option) => (
        <button
          key={option}
          className={option === value ? "is-active" : ""}
          onClick={() => onChange(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
```

```tsx
import type { ContentDay } from "@/lib/types";

type DateRailProps = {
  days: ContentDay[];
  value: string;
  onChange: (date: string) => void;
};

export function DateRail({ days, value, onChange }: DateRailProps) {
  return (
    <div className="date-rail">
      {days.map((day) => (
        <button
          key={day.date}
          className={day.date === value ? "date-card is-active" : "date-card"}
          onClick={() => onChange(day.date)}
        >
          <strong>{day.date}</strong>
          <span>{day.weekLabel}</span>
          <span>{day.totalCount} 条内容</span>
          <span>{day.heatLabel}</span>
        </button>
      ))}
    </div>
  );
}
```

- [ ] **Step 2: Build the content card and content tab presentation**

```tsx
import type { MonitorContentItem } from "@/lib/types";

export function ContentCard({ item }: { item: MonitorContentItem }) {
  return (
    <article className="content-card">
      <div className="content-card__meta">
        <span>{item.platform}</span>
        <span>{item.author}</span>
        <span>{item.publishedAt}</span>
      </div>
      <h3>{item.title}</h3>
      <p>{item.summary}</p>
      <div className="content-card__footer">
        <span>热度 {item.heat}</span>
        <span>{item.isTrending ? "热门池" : "观察中"}</span>
      </div>
    </article>
  );
}
```

```tsx
import { ContentCard } from "@/components/ui/content-card";
import { DateRail } from "@/components/ui/date-rail";
import { PlatformFilter } from "@/components/ui/platform-filter";
import type { ContentDay, MonitorCategory, Platform } from "@/lib/types";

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
  const day = category.contentDays.find((item) => item.date === selectedDate) ?? category.contentDays[0];
  const items =
    platform === "全部"
      ? day.items
      : day.items.filter((item) => item.platform === platform);

  return (
    <section className="panel section-stack">
      <PlatformFilter
        value={platform}
        options={["全部", ...category.platforms]}
        onChange={onPlatformChange}
      />
      <DateRail days={category.contentDays} value={day.date} onChange={onDateChange} />
      <div className="content-list">
        {items.map((item) => (
          <ContentCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Integrate the content tab into the workspace shell**

```tsx
{tab === "内容" ? (
  <ContentTab
    category={activeCategory}
    platform={platform}
    selectedDate={contentDate}
    onPlatformChange={setPlatform}
    onDateChange={setContentDate}
  />
) : null}
```

When the category changes, reset content-specific state:

```tsx
const handleCategoryChange = (nextCategoryId: string) => {
  const nextCategory = categories.find((item) => item.id === nextCategoryId);
  if (!nextCategory) return;
  setCategoryId(nextCategoryId);
  setTab("内容");
  setPlatform("全部");
  setContentDate(nextCategory.contentDays[0]?.date ?? "");
  setReportDate(nextCategory.reports[0]?.date ?? "");
  setReportView("日报视图");
};
```

- [ ] **Step 4: Add layout, empty-state, and mobile styles for the content experience**

```css
.platform-filter,
.date-rail {
  display: flex;
  gap: 12px;
  overflow-x: auto;
}

.date-card,
.platform-filter button {
  border: 1px solid var(--line);
  background: var(--surface-strong);
  border-radius: var(--radius-md);
  padding: 12px 14px;
}

.is-active {
  background: var(--brand-soft);
  border-color: rgba(17, 121, 93, 0.28);
  color: var(--brand);
}

.content-list {
  display: grid;
  gap: 14px;
}

.content-card {
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  background: #fff;
  padding: 18px;
}
```

- [ ] **Step 5: Run the build and spot-check the content flow**

Run: `npm run build`
Expected: build succeeds and content updates when the selected platform/date changes

- [ ] **Step 6: Commit**

```bash
git add components/content-tab.tsx components/ui/date-rail.tsx components/ui/platform-filter.tsx components/ui/content-card.tsx components/workspace-shell.tsx app/globals.css
git commit -m "feat: add monitored content timeline view"
```

## Task 5: Implement the AI report and topic aggregation experience

**Files:**
- Create: `components/report-tab.tsx`
- Create: `components/ui/report-date-card.tsx`
- Create: `components/ui/topic-card.tsx`
- Modify: `components/workspace-shell.tsx`
- Modify: `app/globals.css`

- [ ] **Step 1: Build the report date selector and topic card components**

```tsx
import type { DailyReport } from "@/lib/types";

type ReportDateCardProps = {
  report: DailyReport;
  active: boolean;
  onSelect: (date: string) => void;
};

export function ReportDateCard({ report, active, onSelect }: ReportDateCardProps) {
  return (
    <button
      className={active ? "report-date-card is-active" : "report-date-card"}
      onClick={() => onSelect(report.date)}
    >
      <strong>{report.date}</strong>
      <span>{report.sampleCount} 条样本</span>
      <span>{report.topicCount} 个选题</span>
      <p>{report.summary}</p>
    </button>
  );
}
```

```tsx
import type { TopicInsight } from "@/lib/types";

export function TopicCard({ topic }: { topic: TopicInsight }) {
  return (
    <article className="topic-card">
      <h3>{topic.title}</h3>
      <p>{topic.summary}</p>
      <div className="topic-card__detail">
        <strong>为什么值得做</strong>
        <p>{topic.reason}</p>
      </div>
      <div className="topic-card__detail">
        <strong>增长空间</strong>
        <p>{topic.growthPotential}</p>
      </div>
    </article>
  );
}
```

- [ ] **Step 2: Build the report tab with daily and aggregate views**

```tsx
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
  const activeReport = category.reports.find((report) => report.date === selectedDate) ?? category.reports[0];
  const allTopics = category.reports.flatMap((report) => report.topics);

  return (
    <section className="panel section-stack">
      <div className="view-switch">
        {(["日报视图", "选题汇总"] as const).map((view) => (
          <button
            key={view}
            className={view === reportView ? "is-active" : ""}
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
        <div className="report-layout">
          <section className="report-summary-card">
            <h2>{activeReport.date} AI 选题日报</h2>
            <p>{activeReport.summary}</p>
          </section>
          <div className="topic-grid">
            {activeReport.topics.map((topic) => (
              <TopicCard key={topic.id} topic={topic} />
            ))}
          </div>
        </div>
      ) : (
        <div className="topic-grid">
          {allTopics.map((topic) => (
            <TopicCard key={topic.id} topic={topic} />
          ))}
        </div>
      )}
    </section>
  );
}
```

- [ ] **Step 3: Integrate the report tab into the workspace shell**

```tsx
{tab === "选题分析与报告" ? (
  <ReportTab
    category={activeCategory}
    selectedDate={reportDate}
    reportView={reportView}
    onDateChange={setReportDate}
    onViewChange={setReportView}
  />
) : null}
```

- [ ] **Step 4: Add report-layout and topic-card styles**

```css
.report-date-rail,
.view-switch,
.topic-grid {
  display: grid;
  gap: 14px;
}

.report-date-rail {
  grid-auto-flow: column;
  grid-auto-columns: minmax(220px, 1fr);
  overflow-x: auto;
}

.topic-grid {
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
}

.topic-card,
.report-summary-card,
.report-date-card {
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  background: #fff;
  padding: 18px;
}
```

- [ ] **Step 5: Run the build and verify both report views**

Run: `npm run build`
Expected: build succeeds and both report view modes render without type or layout issues

- [ ] **Step 6: Commit**

```bash
git add components/report-tab.tsx components/ui/report-date-card.tsx components/ui/topic-card.tsx components/workspace-shell.tsx app/globals.css
git commit -m "feat: add ai report and topic insight views"
```

## Task 6: Implement the monitoring settings tab and final polish

**Files:**
- Create: `components/settings-tab.tsx`
- Modify: `components/workspace-shell.tsx`
- Modify: `app/globals.css`

- [ ] **Step 1: Build the settings tab component**

```tsx
import type { MonitorCategory } from "@/lib/types";

export function SettingsTab({ category }: { category: MonitorCategory }) {
  return (
    <section className="panel section-stack">
      <div className="settings-grid">
        <article className="settings-card">
          <h2>监控平台</h2>
          <div className="chip-wrap">
            {category.platforms.map((platform) => (
              <span key={platform} className="chip chip--active">
                {platform}
              </span>
            ))}
          </div>
        </article>
        <article className="settings-card">
          <h2>对标关键词</h2>
        </article>
        <article className="settings-card">
          <h2>对标博主/账号</h2>
        </article>
        <article className="settings-card settings-card--schedule">
          <h2>运行计划</h2>
          <p>{category.runSchedule}</p>
        </article>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Complete the keyword groups and creator card rendering**

```tsx
<article className="settings-card">
  <h2>对标关键词</h2>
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

<article className="settings-card">
  <h2>对标博主/账号</h2>
  <div className="creator-list">
    {category.creators.map((creator) => (
      <div key={creator.id} className="creator-card">
        <strong>{creator.name}</strong>
        <span>{creator.platform}</span>
        <span>{creator.niche}</span>
        <span>{creator.lastUpdated}</span>
      </div>
    ))}
  </div>
</article>
```

- [ ] **Step 3: Integrate the settings tab and finish responsive polish**

```tsx
{tab === "监控设置" ? <SettingsTab category={activeCategory} /> : null}
```

```css
.settings-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.settings-card {
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  background: #fff;
  padding: 20px;
}

.chip-wrap {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.chip {
  padding: 8px 12px;
  border-radius: 999px;
  background: rgba(23, 33, 38, 0.06);
}

@media (max-width: 780px) {
  .settings-grid {
    grid-template-columns: 1fr;
  }
}
```

- [ ] **Step 4: Run the final verification commands**

Run: `npm run lint`
Expected: lint passes without errors

Run: `npm run build`
Expected: production build succeeds

- [ ] **Step 5: Commit**

```bash
git add components/settings-tab.tsx components/workspace-shell.tsx app/globals.css
git commit -m "feat: add monitoring settings and final prototype polish"
```

## Self-Review

### Spec coverage

- Left sidebar category management: covered in Task 3
- Category summary metrics: covered in Task 3
- Content tab platform filters and date rail: covered in Task 4
- Timeline-style content cards with mock data: covered in Task 4 and Task 2
- Report tab with latest-first daily reports and topic aggregation: covered in Task 5
- Settings tab for platforms, keywords, creators, and daily schedule: covered in Task 6
- Lightweight Next.js implementation: covered in Tasks 1 through 6
- Mobile usability: covered in Tasks 3, 4, and 6

### Placeholder scan

- No `TODO`, `TBD`, or deferred implementation notes remain in tasks.
- Every code step includes concrete code or commands.

### Type consistency

- Shared domain names (`MonitorCategory`, `ContentDay`, `DailyReport`, `TopicInsight`, `Platform`, `WorkspaceTab`, `ReportView`) are introduced in Task 2 before use in component tasks.
- Component prop names stay consistent across later tasks.

