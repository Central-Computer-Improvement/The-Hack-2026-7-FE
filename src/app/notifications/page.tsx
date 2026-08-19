import ProfileCard from "@/components/notifications/ProfileCard";
import NotificationList from "@/components/notifications/NotificationList";

export default function NotificationsPage() {
    // TODO: ganti dummy user ini dengan data user asli dari auth/session
    const currentUser = {
        name: "Robert Fox",
        avatarUrl: undefined,
    };

    return (
        <main className="min-h-screen bg-gray-50 px-6 py-10">
            <div className="mx-auto flex max-w-6xl gap-6 rounded-3xl bg-gradient-to-br from-sky-400 to-blue-600 p-6">
                <aside className="w-full max-w-xs rounded-3xl bg-gradient-to-b from-sky-300 to-blue-500">
                    <ProfileCard user={currentUser} />
                </aside>

                <section className="flex flex-1 flex-col">
                    <NotificationList />
                </section>
            </div>
        </main>
    );
}