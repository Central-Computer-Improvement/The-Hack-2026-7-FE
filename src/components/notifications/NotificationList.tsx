"use client";

import { useEffect, useState } from "react";
import { Notification, NotificationCategory } from "@/types/notification";
import { getNotifications, markNotificationAsRead } from "@/lib/api/notifications";
import NotificationItem from "./NotificationItem";
import NotificationTabs from "./NotificationTabs";

export default function NotificationList() {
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
        } catch {
            // silent fail, gak perlu block UI
        }
    }

    return (
        <div className="flex flex-1 flex-col overflow-hidden rounded-3xl">
            <NotificationTabs active={activeTab} onChange={setActiveTab} />

            <div className="mt-4 flex-1 overflow-y-auto rounded-2xl bg-white">
                {isLoading && (
                    <div className="flex flex-col gap-3 p-6">
                        {[...Array(3)].map((_, i) => (
                            <div key={i} className="h-16 animate-pulse rounded-xl bg-gray-100" />
                        ))}
                    </div>
                )}

                {!isLoading && error && (
                    <p className="p-6 text-center text-sm text-red-500">{error}</p>
                )}

                {!isLoading && !error && notifications.length === 0 && (
                    <p className="p-10 text-center text-gray-400">Belum ada notifikasi.</p>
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
                            onClick={() => handleItemClick(notif)}
                        />
                    ))}
            </div>
        </div>
    );
}