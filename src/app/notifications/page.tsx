"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import ProfileCard from "@/components/notifications/ProfileCard";
import NotificationList from "@/components/notifications/NotificationList";
import { getStoredUser, type AuthUser } from "@/lib/api";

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

    useEffect(() => {
        const timer = setTimeout(() => setIsMounted(true), 0);
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        if (isMounted && !user) {
            router.replace("/login");
        }
    }, [isMounted, user, router]);

    if (!isMounted || !user) {
        return null;
    }

    return (
        <main className="flex min-h-screen flex-col bg-gray-50">
            <Navbar user={{ name: user.name }} notificationCount={0} />

            <div className="flex flex-1 px-4 py-8 sm:px-6 sm:py-10">
                <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 rounded-[2rem] bg-gradient-to-br from-sky-400 to-blue-600 p-4 shadow-xl shadow-blue-900/10 sm:flex-row sm:p-6">
                    <aside className="w-full rounded-3xl bg-gradient-to-b from-sky-300/60 to-blue-500/60 sm:max-w-xs">
                        <ProfileCard user={{ name: user.name, avatarUrl: undefined }} />
                    </aside>

                    <section className="flex flex-1 flex-col">
                        <NotificationList />
                    </section>
                </div>
            </div>
        </main>
    );
}
