"use client";

import { useMemo, useState } from "react";
import { CategoryOverview } from "@/components/category-overview";
import { CategorySidebar } from "@/components/category-sidebar";
import { ContentTab } from "@/components/content-tab";
import { ReportTab } from "@/components/report-tab";
import { SettingsTab } from "@/components/settings-tab";
import { TabNav } from "@/components/tab-nav";
import type { MonitorCategory, Platform, ReportView, WorkspaceTab } from "@/lib/types";

type WorkspaceShellProps = {
  categories: MonitorCategory[];
};

export function WorkspaceShell({ categories }: WorkspaceShellProps) {
  const firstCategory = categories[0];
  const [categoryId, setCategoryId] = useState(firstCategory?.id ?? "");
  const [tab, setTab] = useState<WorkspaceTab>("内容");
  const [platform, setPlatform] = useState<Platform>("全部");
  const [contentDate, setContentDate] = useState(firstCategory?.contentDays[0]?.date ?? "");
  const [reportDate, setReportDate] = useState(firstCategory?.reports[0]?.date ?? "");
  const [reportView, setReportView] = useState<ReportView>("日报视图");

  const activeCategory = useMemo(
    () => categories.find((category) => category.id === categoryId) ?? firstCategory,
    [categories, categoryId, firstCategory]
  );

  const handleCategoryChange = (nextCategoryId: string) => {
    const nextCategory = categories.find((item) => item.id === nextCategoryId);
    if (!nextCategory) {
      return;
    }

    setCategoryId(nextCategoryId);
    setTab("内容");
    setPlatform("全部");
    setContentDate(nextCategory.contentDays[0]?.date ?? "");
    setReportDate(nextCategory.reports[0]?.date ?? "");
    setReportView("日报视图");
  };

  if (!activeCategory) {
    return null;
  }

  return (
    <main className="workspace-shell">
      <CategorySidebar
        categories={categories}
        activeCategoryId={activeCategory.id}
        onSelect={handleCategoryChange}
      />

      <div className="main-stack">
        <CategoryOverview category={activeCategory} />

        <div className="panel tab-nav">
          <TabNav value={tab} onChange={setTab} />
        </div>

        {tab === "内容" ? (
          <ContentTab
            category={activeCategory}
            platform={platform}
            selectedDate={contentDate}
            onPlatformChange={setPlatform}
            onDateChange={setContentDate}
          />
        ) : null}

        {tab === "选题分析与报告" ? (
          <ReportTab
            category={activeCategory}
            selectedDate={reportDate}
            reportView={reportView}
            onDateChange={setReportDate}
            onViewChange={setReportView}
          />
        ) : null}

        {tab === "监控设置" ? <SettingsTab category={activeCategory} /> : null}
      </div>
    </main>
  );
}
