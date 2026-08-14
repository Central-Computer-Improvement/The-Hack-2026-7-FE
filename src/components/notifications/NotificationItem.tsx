interface NotificationItemProps {
    name: string;
    avatarUrl?: string | null;
    message: string;
    isRead: boolean;
    createdAt: string;
    onClick?: () => void;
}

function BellIcon() {
    return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-gray-700" fill="currentColor">
            <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.89 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4a1.5 1.5 0 0 0-3 0v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z" />
        </svg>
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
    onClick,
}: NotificationItemProps) {
    return (
        <button
            onClick={onClick}
            className={`flex w-full items-center gap-4 border-b border-gray-200 px-2 py-5 text-left transition hover:bg-sky-50
        ${!isRead ? "bg-sky-50/60" : "bg-transparent"}`}
        >
            <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-gray-100">
                {avatarUrl ? (
                    <img src={avatarUrl} alt={name} className="h-full w-full object-cover" />
                ) : (
                    <BellIcon />
                )}
            </div>

            <div className="min-w-0 flex-1">
                <p className="truncate text-lg font-semibold text-gray-900">{name}</p>
                <p className="truncate text-sm text-gray-500">{message}</p>
            </div>

            <div className="flex shrink-0 flex-col items-end gap-1">
                <span className="text-xs text-gray-400">{timeAgo(createdAt)}</span>
                {!isRead && <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />}
            </div>
        </button>
    );
}