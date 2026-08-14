import Link from "next/link";
import { DefaultAvatarIcon } from "./icons";

export type NavbarUser = {
  name: string;
  avatarUrl?: string;
};

export default function ProfileAvatar({
  user = null,
  href,
  size = 38,
  className = "",
}: {
  /** Pass `null`/`undefined` (the default) to render the logged-out placeholder. */
  user?: NavbarUser | null;
  /** Overrides the default destination (`/profile` when logged in, `/login` when not). */
  href?: string;
  size?: number;
  className?: string;
}) {
  const isLoggedIn = Boolean(user);
  const linkHref = href ?? (isLoggedIn ? "/profile" : "/login");
  const initial = user?.name?.trim().charAt(0).toUpperCase();

  return (
    <Link
      href={linkHref}
      aria-label={isLoggedIn ? `Profil ${user!.name}` : "Masuk ke akun"}
      title={isLoggedIn ? user!.name : "Masuk ke akun"}
      className={`block shrink-0 overflow-hidden rounded-full ring-1 ring-black/[.06] transition-opacity hover:opacity-80 ${className}`}
      style={{ width: size, height: size }}
    >
      {isLoggedIn && user?.avatarUrl ? (
        // eslint-disable-next-line @next/next/no-img-element -- avatar sources are arbitrary/user-provided URLs
        <img
          src={user.avatarUrl}
          alt={user.name}
          width={size}
          height={size}
          className="h-full w-full object-cover"
        />
      ) : isLoggedIn ? (
        <div
          className="flex h-full w-full items-center justify-center bg-[#0e7490] font-semibold text-white"
          style={{ fontSize: size * 0.42 }}
        >
          {initial}
        </div>
      ) : (
        <DefaultAvatarIcon className="h-full w-full" />
      )}
    </Link>
  );
}
