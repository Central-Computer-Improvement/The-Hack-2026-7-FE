"use client";

export type DashboardTab = "pekerjaan" | "kursus";

const TABS: { key: DashboardTab; label: string }[] = [
  { key: "pekerjaan", label: "Pekerjaan" },
  { key: "kursus", label: "Kursus" },
];

/**
 * "Pekerjaan / Kursus" switch on `/dashboard`, toggling between the two
 * saved-items grids. Same gradient-underline tab treatment as
 * `CategoryFilterBar`'s category tabs (just centered, and without the
 * icon/scroll bits since there are only two, fixed options here) — so it
 * reads as the same tab control elsewhere in the app, not a one-off.
 */
export default function DashboardTabs({
  active,
  onChange,
}: {
  active: DashboardTab;
  onChange: (tab: DashboardTab) => void;
}) {
  return (
    <div role="tablist" aria-label="Jenis data tersimpan" className="flex items-center justify-center gap-10 border-b border-[#e0e0e0]">
      {TABS.map(({ key, label }) => {
        const isActive = key === active;
        return (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(key)}
            className={`relative px-1 pb-3 text-[14.5px] font-medium transition-colors duration-200 ${
              isActive ? "text-[#0C7FF2]" : "text-[#a6a6a6] hover:text-[#0C7FF2]"
            }`}
          >
            {label}
            {isActive ? (
              <span className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-[#0C7FF2] to-[#3CD8FF]" />
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
