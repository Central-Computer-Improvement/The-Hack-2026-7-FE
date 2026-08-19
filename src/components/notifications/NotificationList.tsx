"use client";

import { useEffect, useState } from "react";
import { Notification, NotificationCategory } from "@/types/notification";
import { getNotifications, markNotificationAsRead } from "@/lib/api/notifications";
import NotificationItem from "./NotificationItem";
import NotificationTabs from "./NotificationTabs";

export default function NotificationList({ onNotificationRead }: { onNotificationRead?: () => void }) {
    const [activeTab, setActiveTab] = useState<NotificationCategory>("all");
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let isMounted = true;

        async function fetchData() {
            setIsLoading(true);
            setError(null);
            try {
                const data = await getNotifications(activeTab);
                if (isMounted) setNotifications(data);
            } catch (err) {
                if (isMounted) setError("Gagal memuat notifikasi. Coba lagi nanti.");
            } finally {
                if (isMounted) setIsLoading(false);
            }
        }

        fetchData();
        return () => {
            isMounted = false;
        };
    }, [activeTab]);

    async function handleItemClick(notif: Notification) {
        if (notif.isRead) return;
        try {
            await markNotificationAsRead(notif.id);
            setNotifications((prev) =>
                prev.map((n) => (n.id === notif.id ? { ...n, isRead: true } : n))
            );
            onNotificationRead?.();
        } catch {
            // silent fail, gak perlu block UI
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

                    {!isLoading && error && (
                        <p className="p-6 text-center text-sm text-red-500">{error}</p>
                    )}

                    {!isLoading && !error && notifications.length === 0 && (
                        <div className="flex h-full flex-col items-center justify-center gap-2 p-10 text-center">
                            <span className="text-3xl">🔔</span>
                            <p className="text-[#9ca3af]">Belum ada notifikasi.</p>
                        </div>
                    )}

                    {!isLoading &&
                        !error &&
                        notifications.map((notif) => (
                            <NotificationItem
                                key={notif.id}
                                name={notif.actor.name}
                                avatarUrl={notif.actor.avatarUrl}
                                message={notif.message}
                                isRead={notif.isRead}
                                createdAt={notif.createdAt}
                                category={notif.category}
                                onClick={() => handleItemClick(notif)}
                            />
                        ))}
                </div>
            </div>
        </div>
    );
}