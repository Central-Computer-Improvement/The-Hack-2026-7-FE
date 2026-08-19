"use client";

import { useEffect, useMemo, useState } from "react";
import { categoryOf, titleOf, Notification, NotificationCategory } from "@/types/notification";
import { getNotifications, markNotificationAsRead } from "@/lib/api/notifications";
import NotificationItem from "./NotificationItem";
import NotificationTabs from "./NotificationTabs";

export default function NotificationList({ onUnreadCountChange }: { onUnreadCountChange?: (count: number) => void }) {
    const [activeTab, setActiveTab] = useState<NotificationCategory>("all");
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Fetched once, not per tab: the backend returns the user's whole list and
    // ignores any category param, so tab switching filters what's already here.
    useEffect(() => {
        let cancelled = false;

        getNotifications()
            .then((data) => {
                if (cancelled) return;
                setNotifications(data);
                onUnreadCountChange?.(data.filter((n) => !n.is_read).length);
            })
            .catch(() => {
                if (!cancelled) setError("Gagal memuat notifikasi. Coba lagi nanti.");
            })
            .finally(() => {
                if (!cancelled) setIsLoading(false);
            });

        return () => {
            cancelled = true;
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps -- run once on mount; onUnreadCountChange is a stable page-level setter
    }, []);

    const visible = useMemo(
        () => (activeTab === "all" ? notifications : notifications.filter((n) => categoryOf(n) === activeTab)),
        [notifications, activeTab],
    );

    async function handleItemClick(notif: Notification) {
        if (notif.is_read) return;
        try {
            await markNotificationAsRead(notif.id);
            setNotifications((prev) => {
                const next = prev.map((n) => (n.id === notif.id ? { ...n, is_read: true } : n));
                onUnreadCountChange?.(next.filter((n) => !n.is_read).length);
                return next;
            });
        } catch {
            // Silent — failing to mark one as read isn't worth blocking the UI.
        }
    }

    return (
        <div className="flex flex-1 flex-col gap-4">
            <div className="flex items-center justify-between px-1">
                <h1 className="font-[family-name:var(--font-plus-jakarta)] text-xl font-bold text-[#12161c]">
                    Notifikasi
                </h1>
            </div>

            <NotificationTabs active={activeTab} onChange={setActiveTab} />

            <div className="flex-1 overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white shadow-sm">
                <div className="h-full overflow-y-auto">
                    {isLoading && (
                        <div className="flex flex-col gap-3 p-6">
                            {[...Array(3)].map((_, i) => (
                                <div key={i} className="h-16 animate-pulse rounded-xl bg-[#f3f4f6]" />
                            ))}
                        </div>
                    )}

                    {!isLoading && error && <p className="p-6 text-center text-sm text-red-500">{error}</p>}

                    {!isLoading && !error && visible.length === 0 && (
                        <div className="flex h-full flex-col items-center justify-center gap-2 p-10 text-center">
                            <span className="text-3xl">🔔</span>
                            <p className="text-[#9ca3af]">Belum ada notifikasi.</p>
                        </div>
                    )}

                    {!isLoading &&
                        !error &&
                        visible.map((notif) => (
                            <NotificationItem
                                key={notif.id}
                                title={titleOf(notif)}
                                message={notif.message}
                                isRead={notif.is_read}
                                createdAt={notif.created_at}
                                category={categoryOf(notif)}
                                onClick={() => handleItemClick(notif)}
                            />
                        ))}
                </div>
            </div>
        </div>
    );
}
