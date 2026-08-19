"use client";

export type DashboardTab = "pekerjaan" | "kursus";

const TABS: { key: DashboardTab; label: string }[] = [
  { key: "pekerjaan", label: "Pekerjaan" },
  { key: "kursus", label: "Kursus" },
];

/**
 * "Pekerjaan / Kursus" switch on `/dashboard`. Same rounded-xl card
 * treatment as `PromoBanners` on the homepage — solid gradient for the
 * active side, white/bordered for the inactive one — just sized down to fit
 * two buttons instead of two full-width banners.
 */
export default function DashboardTabs({
  active,
  onChange,
}: {
  active: DashboardTab;
  onChange: (tab: DashboardTab) => void;
}) {
  return (
    <div role="tablist" aria-label="Jenis data tersimpan" className="flex justify-center gap-4 border-b border-[#e0e0e0] pb-8 pt-4">
      {TABS.map(({ key, label }) => {
        const isActive = key === active;
        return (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(key)}
            className={`w-[240px] sm:w-[280px] rounded-2xl py-4 text-[20px] font-bold transition-colors ${
              isActive
                ? "text-white"
                : "border border-[#e0e0e0] bg-white text-[#0C7FF2] hover:border-[#0C7FF2]"
            }`}
            style={isActive ? { backgroundImage: "linear-gradient(to right, #3CD8FF, #2D9CFF)" } : undefined}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
