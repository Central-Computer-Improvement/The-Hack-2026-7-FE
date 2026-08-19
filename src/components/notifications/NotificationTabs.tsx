import { NotificationCategory } from "@/types/notification";

const TABS: { key: NotificationCategory; label: string }[] = [
    { key: "all", label: "Semua" },
    { key: "job", label: "Pekerjaan" },
    { key: "mention", label: "Mention" },
];

interface NotificationTabsProps {
    active: NotificationCategory;
    onChange: (tab: NotificationCategory) => void;
}

export default function NotificationTabs({ active, onChange }: NotificationTabsProps) {
    return (
        <div className="flex gap-2 rounded-2xl border border-[#e5e7eb] bg-white p-2 shadow-sm">
            {TABS.map((tab) => {
                const isActive = tab.key === active;
                return (
                    <button
                        key={tab.key}
                        type="button"
                        onClick={() => onChange(tab.key)}
                        className={`flex-1 rounded-xl py-2.5 text-sm font-semibold transition-all duration-200 active:scale-95 sm:text-base
              ${isActive
                                ? "bg-gradient-to-r from-[#3CD8FF] to-[#0A66C2] text-white shadow-md shadow-[#0C7FF2]/20"
                                : "text-[#0A66C2]/60 hover:bg-[#f0f9ff]"
                            }`}
                    >
                        {tab.label}
                    </button>
                );
            })}
        </div>
    );
}