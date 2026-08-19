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

/** Same look as `/kursus` and friends — white card, thin border/shadow — not
 * the loud full-bleed gradient this used to sit on. */
export default function ProfileCard({
    user,
    onRiwayatClick,
    onStatusClick,
}: ProfileCardProps) {
    return (
        <div className="flex flex-col items-center gap-6 px-6 py-10">
            <div className="flex h-32 w-32 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-[#3CD8FF]/15 to-[#0A66C2]/15 ring-4 ring-[#e5e7eb]">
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

            <h2 className="font-[family-name:var(--font-plus-jakarta)] text-2xl font-bold text-[#12161c]">
                {user.name}
            </h2>

            <div className="flex w-full max-w-[260px] flex-col gap-3">
                <button
                    type="button"
                    onClick={onRiwayatClick}
                    className="flex items-center justify-center gap-2 rounded-full border border-[#e5e7eb] bg-white py-2.5 font-medium text-[#374151] transition-colors hover:border-[#0C7FF2]/40 hover:bg-[#f9fafb] active:scale-[0.98]"
                >
                    <ClockIcon className="h-4 w-4" />
                    Riwayat Lamaran
                </button>
                <button
                    type="button"
                    onClick={onStatusClick}
                    disabled={!onStatusClick}
                    title={onStatusClick ? undefined : "Belum tersedia"}
                    className="flex items-center justify-center gap-2 rounded-full border border-[#e5e7eb] bg-white py-2.5 font-medium text-[#374151] transition-colors hover:border-[#0C7FF2]/40 hover:bg-[#f9fafb] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:border-[#e5e7eb] disabled:hover:bg-white"
                >
                    <CheckCircleIcon />
                    Status Lamaran
                </button>
            </div>
        </div>
    );
}
