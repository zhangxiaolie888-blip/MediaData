import type { Platform } from "@/lib/types";

type PlatformFilterProps = {
  value: Platform;
  options: Platform[];
  onChange: (platform: Platform) => void;
};

export function PlatformFilter({ value, options, onChange }: PlatformFilterProps) {
  return (
    <div className="platform-filter" aria-label="平台筛选">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          className={`chip-button ${option === value ? "is-active" : ""}`}
          onClick={() => onChange(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
