"use client";

export type DashboardTab = "pekerjaan" | "kursus";

const TABS: { key: DashboardTab; label: string }[] = [
  { key: "pekerjaan", label: "Pekerjaan" },
  { key: "kursus", label: "Kursus" },
];

/**
 * "Pekerjaan / Kursus" pill switcher on `/dashboard`, toggling between the
 * two saved-items grids. Same rounded-pill language as the rest of the
 * listing pages' controls (`JobFilterBar`'s filter pills, `CategoryFilterBar`'s
 * gradient underline) — just laid out as a segmented control.
 */
export default function DashboardTabs({
  active,
  onChange,
}: {
  active: DashboardTab;
  onChange: (tab: DashboardTab) => void;
}) {
  return (
    <div role="tablist" aria-label="Jenis data tersimpan" className="inline-flex items-center gap-1 rounded-full border border-[#e0e0e0] bg-white p-1">
      {TABS.map(({ key, label }) => {
        const isActive = key === active;
        return (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(key)}
            className={`rounded-full px-8 py-2.5 text-[13.5px] font-semibold whitespace-nowrap transition-all duration-200 ${
              isActive
                ? "bg-gradient-to-r from-[#0C7FF2] to-[#3CD8FF] text-[#fafafa] shadow-sm"
                : "text-[#0C7FF2] hover:bg-[#f0f9ff]"
            }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
