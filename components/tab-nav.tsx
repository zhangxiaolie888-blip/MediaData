import type { WorkspaceTab } from "@/lib/types";

type TabNavProps = {
  value: WorkspaceTab;
  onChange: (tab: WorkspaceTab) => void;
};

const tabs: WorkspaceTab[] = ["内容", "选题分析与报告", "监控设置"];

export function TabNav({ value, onChange }: TabNavProps) {
  return (
    <>
      {tabs.map((tab) => (
        <button
          key={tab}
          type="button"
          className={`tab-nav__button ${value === tab ? "is-active" : ""}`}
          onClick={() => onChange(tab)}
        >
          {tab}
        </button>
      ))}
    </>
  );
}
