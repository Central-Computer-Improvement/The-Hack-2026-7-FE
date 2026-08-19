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
    <div role="tablist" aria-label="Jenis data tersimpan" className="flex gap-3 border-b border-[#e0e0e0] pb-6">
      {TABS.map(({ key, label }) => {
        const isActive = key === active;
        return (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(key)}
            className={`rounded-xl px-8 py-3 text-[14px] font-extrabold transition-colors ${
              isActive
                ? "text-white"
                : "border border-[#d1d5db] bg-white text-[#0C7FF2] hover:border-[#0C7FF2]"
            }`}
            style={isActive ? { backgroundImage: "linear-gradient(135deg, #3CD8FF 0%, #2D9CFF 100%)" } : undefined}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
