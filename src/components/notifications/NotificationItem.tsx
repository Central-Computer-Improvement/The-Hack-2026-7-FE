import { BellIcon } from "@/components/layout/icons";

interface NotificationItemProps {
    name: string;
    avatarUrl?: string | null;
    message: string;
    isRead: boolean;
    createdAt: string;
    category?: "job" | "mention";
    onClick?: () => void;
}

function CategoryBadge({ category }: { category?: "job" | "mention" }) {
    if (!category) return null;

    const isJob = category === "job";
    return (
        <span
            className={`flex h-5 w-5 items-center justify-center rounded-full ring-2 ring-white
        ${isJob ? "bg-emerald-500" : "bg-violet-500"}`}
        >
            {isJob ? (
                <svg viewBox="0 0 24 24" className="h-3 w-3 text-white" fill="currentColor">
                    <path d="M20 7h-4V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2zM10 5h4v2h-4z" />
                </svg>
            ) : (
                <svg viewBox="0 0 24 24" className="h-3 w-3 text-white" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c1.61 0 2.68-.35 3.4-.72l-.53-1.85c-.63.28-1.5.57-2.87.57-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8c0 1.5-.39 2.55-.98 2.55-.63 0-.72-.4-.72-1.13V8h-1.9v.68c-.44-.5-1.1-.8-1.9-.8-1.66 0-3 1.46-3 3.62 0 2.15 1.34 3.62 3 3.62.82 0 1.5-.35 1.95-.94.34.6.98.94 1.87.94 1.83 0 2.68-1.9 2.68-4.42C22 6.13 17.87 2 12 2zm0 12.5c-.83 0-1.5-.85-1.5-1.9s.67-1.9 1.5-1.9 1.5.85 1.5 1.9-.67 1.9-1.5 1.9z" />
                </svg>
            )}
        </span>
    );
}

function timeAgo(iso: string) {
    const diffMs = Date.now() - new Date(iso).getTime();
    const mins = Math.floor(diffMs / 60000);
    if (mins < 1) return "Baru saja";
    if (mins < 60) return `${mins} menit lalu`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours} jam lalu`;
    return `${Math.floor(hours / 24)} hari lalu`;
}

export default function NotificationItem({
    name,
    avatarUrl,
    message,
    isRead,
    createdAt,
    category,
    onClick,
}: NotificationItemProps) {
    return (
        <button
            type="button"
            onClick={onClick}
            className={`group flex w-full items-center gap-4 border-b border-[#f3f4f6] px-5 py-4 text-left transition-colors last:border-b-0
        ${!isRead ? "bg-[#f0f9ff]/70" : "bg-white"} hover:bg-[#f0f9ff]`}
        >
            <div className="relative shrink-0">
                <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-full bg-[#f3f4f6] ring-2 ring-white shadow-sm">
                    {avatarUrl ? (
                        <img src={avatarUrl} alt={name} className="h-full w-full object-cover" />
                    ) : (
                        <BellIcon className="h-6 w-6" />
                    )}
                </div>
                <span className="absolute -bottom-0.5 -right-0.5">
                    <CategoryBadge category={category} />
                </span>
            </div>

            <div className="min-w-0 flex-1">
                <p className="truncate font-semibold text-[#12161c]">{name}</p>
                <p className="mt-0.5 truncate text-sm text-[#667085]">{message}</p>
            </div>

            <div className="flex shrink-0 flex-col items-end gap-1.5">
                <span className="text-xs text-[#9ca3af]">{timeAgo(createdAt)}</span>
                {!isRead && <span className="h-2 w-2 rounded-full bg-[#0C7FF2]" />}
            </div>
        </button>
    );
}