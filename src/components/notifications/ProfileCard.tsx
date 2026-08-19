import { type NavbarUser } from "@/components/layout/ProfileAvatar";
import { ClockIcon } from "@/components/home/homeIcons";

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

function CheckCircleIcon() {
    return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2}>
            <circle cx="12" cy="12" r="9" />
            <path d="M8.5 12.5l2.5 2.5 4.5-5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

export default function ProfileCard({
    user,
    onRiwayatClick,
    onStatusClick,
}: ProfileCardProps) {
    return (
        <div className="flex flex-col items-center gap-6 px-6 py-10">
            <div className="flex h-36 w-36 items-center justify-center overflow-hidden rounded-full bg-white ring-4 ring-white/60 shadow-lg">
                {user.avatarUrl ? (
                    <img
                        src={user.avatarUrl}
                        alt={user.name}
                        className="h-full w-full object-cover"
                    />
                ) : (
                    <span className="text-4xl font-bold text-[#0A66C2]">
                        {getInitials(user.name)}
                    </span>
                )}
            </div>

            <h2 className="font-[family-name:var(--font-plus-jakarta)] text-2xl font-bold text-white drop-shadow-sm">
                {user.name}
            </h2>

            <div className="flex w-full max-w-[260px] flex-col gap-3">
                <button
                    type="button"
                    onClick={onRiwayatClick}
                    className="flex items-center justify-center gap-2 rounded-full bg-white/95 py-2.5 font-medium text-[#374151] shadow-sm transition hover:bg-white hover:shadow-md active:scale-[0.98]"
                >
                    <ClockIcon className="h-4 w-4" />
                    Riwayat Lamaran
                </button>
                <button
                    type="button"
                    onClick={onStatusClick}
                    disabled={!onStatusClick}
                    title={onStatusClick ? undefined : "Belum tersedia"}
                    className="flex items-center justify-center gap-2 rounded-full bg-white/95 py-2.5 font-medium text-[#374151] shadow-sm transition hover:bg-white hover:shadow-md active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:shadow-sm"
                >
                    <CheckCircleIcon />
                    Status Lamaran
                </button>
            </div>
        </div>
    );
}