"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import ProfileCard from "@/components/notifications/ProfileCard";
import NotificationList from "@/components/notifications/NotificationList";
import { getNotifications } from "@/lib/api/notifications";
import { getStoredUser, type AuthUser } from "@/lib/api";
import { inter, plusJakartaSans } from "@/lib/fonts";

function subscribeToSession() {
    return () => {};
}

function getServerSnapshot(): AuthUser | null {
    return null;
}

export default function NotificationsPage() {
    const router = useRouter();
    const user = useSyncExternalStore(subscribeToSession, getStoredUser, getServerSnapshot);
    const [isMounted, setIsMounted] = useState(false);
    // Independent from whatever tab NotificationList is showing (which is
    // filtered by category) — this always reflects the true total across
    // every category, same number the Navbar bell badge should show.
    const [unreadCount, setUnreadCount] = useState(0);

    useEffect(() => {
        const timer = setTimeout(() => setIsMounted(true), 0);
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        if (isMounted && !user) {
            router.replace("/login");
        }
    }, [isMounted, user, router]);

    useEffect(() => {
        if (!isMounted || !user) return;
        let cancelled = false;
        getNotifications("all")
            .then((data) => {
                if (!cancelled) setUnreadCount(data.filter((n) => !n.isRead).length);
            })
            .catch(() => {
                // Badge just stays at whatever it already was — not worth a
                // visible error for a secondary count.
            });
        return () => {
            cancelled = true;
        };
    }, [isMounted, user]);

    if (!isMounted || !user) {
        return null;
    }

    return (
        <div
            className={`${inter.variable} ${plusJakartaSans.variable} flex min-h-screen flex-col bg-[#f9fafb] font-[family-name:var(--font-inter)]`}
        >
            <Navbar user={{ name: user.name }} notificationCount={unreadCount} />

            <main className="mx-auto flex w-full max-w-[1200px] flex-1 flex-col gap-6 px-4 pt-8 pb-12 sm:flex-row sm:px-6 lg:px-[60px]">
                <aside className="h-fit w-full shrink-0 rounded-2xl border border-[#e5e7eb] bg-white shadow-sm sm:max-w-xs">
                    <ProfileCard
                        user={{ name: user.name, avatarUrl: undefined }}
                        onRiwayatClick={() => router.push("/riwayat-lamaran")}
                    />
                </aside>

                <section className="flex flex-1 flex-col">
                    <NotificationList
                        onNotificationRead={() => setUnreadCount((current) => Math.max(0, current - 1))}
                    />
                </section>
            </main>
        </div>
    );
}
