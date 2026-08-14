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
        <div className="flex gap-3 rounded-2xl bg-white p-3">
            {TABS.map((tab) => {
                const isActive = tab.key === active;
                return (
                    <button
                        key={tab.key}
                        onClick={() => onChange(tab.key)}
                        className={`flex-1 rounded-full py-3 text-lg font-semibold transition-all
              ${isActive
                                ? "bg-gradient-to-r from-sky-400 to-blue-600 text-white shadow-md"
                                : "bg-sky-100 text-white/90 hover:bg-sky-200"
                            }`}
                    >
                        {tab.label}
                    </button>
                );
            })}
        </div>
    );
}