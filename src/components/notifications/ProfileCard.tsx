import { type NavbarUser } from "@/components/layout/ProfileAvatar";

interface ProfileCardProps {
    user: NavbarUser;
    onRiwayatClick?: () => void;
    onStatusClick?: () => void;
}

function getInitials(name: string) {
    return name
        .split(" ")
        .map((word) => word[0])
        .slice(0, 2)
        .join("")
        .toUpperCase();
}

export default function ProfileCard({
    user,
    onRiwayatClick,
    onStatusClick,
}: ProfileCardProps) {
    return (
        <div className="flex flex-col items-center gap-6 px-6 py-10">
            <div className="flex h-40 w-40 items-center justify-center overflow-hidden rounded-full bg-white/90 ring-4 ring-white/40">
                {user.avatarUrl ? (
                    <img
                        src={user.avatarUrl}
                        alt={user.name}
                        className="h-full w-full object-cover"
                    />
                ) : (
                    <span className="text-4xl font-bold text-blue-600">
                        {getInitials(user.name)}
                    </span>
                )}
            </div>

            <h2 className="text-2xl font-bold text-gray-900">{user.name}</h2>

            <div className="flex w-full max-w-[260px] flex-col gap-3">
                <button
                    onClick={onRiwayatClick}
                    className="rounded-full border border-gray-800 bg-white/90 py-2.5 font-medium text-gray-900 transition hover:bg-white"
                >
                    Riwayat Lamaran
                </button>
                <button
                    onClick={onStatusClick}
                    className="rounded-full border border-gray-800 bg-white/90 py-2.5 font-medium text-gray-900 transition hover:bg-white"
                >
                    Status Lamaran
                </button>
            </div>
        </div>
    );
}