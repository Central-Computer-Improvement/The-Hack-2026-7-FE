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
        <div className="flex gap-2 rounded-2xl bg-white/95 p-2 shadow-sm">
            {TABS.map((tab) => {
                const isActive = tab.key === active;
                return (
                    <button
                        key={tab.key}
                        onClick={() => onChange(tab.key)}
                        className={`flex-1 rounded-xl py-2.5 text-sm font-semibold transition-all duration-200 active:scale-95 sm:text-base
              ${isActive
                                ? "bg-gradient-to-r from-sky-400 to-blue-600 text-white shadow-md shadow-blue-500/20"
                                : "text-blue-900/60 hover:bg-sky-50"
                            }`}
                    >
                        {tab.label}
                    </button>
                );
            })}
        </div>
    );
}