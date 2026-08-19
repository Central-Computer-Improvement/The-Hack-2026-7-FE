import Navbar from "@/components/layout/Navbar";
import ProfileCard from "@/components/notifications/ProfileCard";
import NotificationList from "@/components/notifications/NotificationList";

export default function NotificationsPage() {
    // TODO: ganti dummy user ini dengan data user asli dari auth/session
    const currentUser = {
        name: "Robert Fox",
        avatarUrl: undefined,
    };

    return (
        <main className="flex min-h-screen flex-col bg-gray-50">
            <Navbar />

            <div className="flex flex-1 px-4 py-8 sm:px-6 sm:py-10">
                <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 rounded-[2rem] bg-gradient-to-br from-sky-400 to-blue-600 p-4 shadow-xl shadow-blue-900/10 sm:flex-row sm:p-6">
                    <aside className="w-full rounded-3xl bg-gradient-to-b from-sky-300/60 to-blue-500/60 sm:max-w-xs">
                        <ProfileCard user={currentUser} />
                    </aside>

                    <section className="flex flex-1 flex-col">
                        <NotificationList />
                    </section>
                </div>
            </div>
        </main>
    );
}