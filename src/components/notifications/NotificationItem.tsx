import { BellIcon } from "@/components/layout/icons";
import { type NotificationCategory } from "@/types/notification";

interface NotificationItemProps {
    title: string;
    message: string;
    isRead: boolean;
    createdAt: string;
    category: Exclude<NotificationCategory, "all">;
    onClick?: () => void;
}

function CategoryBadge({ category }: { category: Exclude<NotificationCategory, "all"> }) {
    const isLamaran = category === "lamaran";
    return (
        <span
            className={`flex h-5 w-5 items-center justify-center rounded-full ring-2 ring-white ${
                isLamaran ? "bg-[#0C7FF2]" : "bg-[#3CD8FF]"
            }`}
        >
            {isLamaran ? (
                <svg viewBox="0 0 24 24" className="h-3 w-3 text-white" fill="currentColor">
                    <path d="M20 7h-4V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2zM10 5h4v2h-4z" />
                </svg>
            ) : (
                <svg viewBox="0 0 24 24" className="h-3 w-3 text-white" fill="currentColor">
                    <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z" />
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
    title,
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
                <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-[#f3f4f6] shadow-sm ring-2 ring-white">
                    <BellIcon className="h-6 w-6" />
                </div>
                <span className="absolute -right-0.5 -bottom-0.5">
                    <CategoryBadge category={category} />
                </span>
            </div>

            <div className="min-w-0 flex-1">
                <p className="truncate font-semibold text-[#12161c]">{title}</p>
                <p className="mt-0.5 truncate text-sm text-[#667085]">{message}</p>
            </div>

            <div className="flex shrink-0 flex-col items-end gap-1.5">
                <span className="text-xs text-[#9ca3af]">{timeAgo(createdAt)}</span>
                {!isRead && <span className="h-2 w-2 rounded-full bg-[#0C7FF2]" />}
            </div>
        </button>
    );
}
