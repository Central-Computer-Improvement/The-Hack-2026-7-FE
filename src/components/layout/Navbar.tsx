"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/auth/Logo";
import NavDropdown, { type NavDropdownItem } from "./NavDropdown";
import ProfileAvatar, { type NavbarUser } from "./ProfileAvatar";
import {
  BellIcon,
  BellIconActive,
  DashboardIcon,
  DashboardIconActive,
  MessageIcon,
  MessageIconActive,
  SearchIcon,
} from "./icons";

export type { NavbarUser };
export type { NavDropdownItem };

export type NavDropdownConfig = {
  label: string;
  items: NavDropdownItem[];
  /** True while the visitor is already on this dropdown's own page — see `NavDropdown`'s `active` prop. */
  active?: boolean;
};

/**
 * Fallback dropdowns for pages that don't pass their own `navDropdowns` —
 * just plain links to the two listing pages. Prefer `buildCariKerjaLinkDropdown()`
 * / `buildBelajarKursusLinkDropdown()` (from `lowongan/jobsData.ts` /
 * `kursus/coursesData.ts`) where possible instead: those link to the same
 * pages but with the full category list, so the dropdown is actually useful.
 */
export const DEFAULT_NAV_DROPDOWNS: NavDropdownConfig[] = [
  {
    label: "Cari Kerja",
    items: [{ label: "Semua Lowongan", href: "/manajemen-lowongan" }],
  },
  {
    label: "Belajar Kursus",
    items: [{ label: "Semua Kursus", href: "/kursus" }],
  },
];

export type NavbarProps = {
  /** Pass `null`/omit to render the logged-out state (default avatar, links to `/login`). */
  user?: NavbarUser | null;
  /** Unread notification count. A small dot badge shows when > 0. */
  notificationCount?: number;
  homeHref?: string;
  messagesHref?: string;
  notificationsHref?: string;
  dashboardHref?: string;
  /** Overrides the profile link (defaults to `/profile` when logged in, `/login` when not). */
  profileHref?: string;
  searchPlaceholder?: string;
  /** Called with the trimmed query when the search form is submitted. */
  onSearch?: (query: string) => void;
  /** Dropdown menus shown next to the logo (defaults to "Cari Kerja" / "Belajar Kursus"). Pass `[]` to hide. */
  navDropdowns?: NavDropdownConfig[];
  /** "Buat Lowongan" CTA shown at the end of the bar. Pass `null` to hide it. */
  createJobHref?: string | null;
  createJobLabel?: string;
  className?: string;
};

/**
 * Global top navigation bar. Stateless w.r.t. auth — pass `user` (or leave it
 * unset) to control the logged-in/out appearance. Safe to drop into any
 * page/layout in the app.
 */
export default function Navbar({
  user = null,
  notificationCount = 0,
  homeHref = "/",
  messagesHref = "/messages",
  notificationsHref = "/notifications",
  dashboardHref = "/dashboard",
  profileHref,
  searchPlaceholder = "Cari pekerjaan impianmu",
  onSearch,
  navDropdowns = DEFAULT_NAV_DROPDOWNS,
  createJobHref = "/job-posting",
  createJobLabel = "Buat Lowongan",
  className = "",
}: NavbarProps) {
  const [query, setQuery] = useState("");
  const pathname = usePathname();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSearch?.(query.trim());
  }

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b border-[#eef0f2] bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80 ${className}`}
    >
      <div className="mx-auto flex h-20 w-full max-w-[1440px] items-center gap-6 px-4 sm:px-6 lg:px-[60px]">
        <Link
          href={homeHref}
          className="shrink-0 transition-transform duration-200 hover:scale-105 active:scale-95"
          aria-label="GraduMate - Beranda"
        >
          <Logo />
        </Link>

        {navDropdowns.length > 0 ? (
          <div className="hidden shrink-0 items-center gap-3 lg:flex">
            {navDropdowns.map((dropdown) => (
              <NavDropdown
                key={dropdown.label}
                label={dropdown.label}
                items={dropdown.items}
                active={dropdown.active}
              />
            ))}
          </div>
        ) : null}

        <div className="hidden min-w-0 flex-1 items-center justify-center sm:flex">
          <form onSubmit={handleSubmit} className="w-full max-w-[880px]">
            <div className="flex w-full items-center gap-2.5 rounded-full border border-[#e0e0e0] bg-white px-4 py-3 transition-all duration-200 focus-within:border-[#0C7FF2] focus-within:shadow-md focus-within:shadow-[#0C7FF2]/10">
              <SearchIcon className="h-4.5 w-4.5 shrink-0 text-[#a6a6a6]" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={searchPlaceholder}
                aria-label={searchPlaceholder}
                className="w-full min-w-0 bg-transparent text-[13px] text-[#12161c] outline-none placeholder:text-[#74767e]"
              />
            </div>
          </form>
        </div>

        <nav className="ml-auto flex shrink-0 items-center gap-3 sm:gap-5 lg:gap-[30px]" aria-label="Navigasi utama">
          <NavIconLink
            href={notificationsHref}
            label="Notifikasi"
            badge={notificationCount}
            icon={<BellIcon className="h-6 w-6" />}
            activeIcon={<BellIconActive className="h-6 w-6" />}
            isActive={pathname === notificationsHref}
          />
          <NavIconLink
            href={messagesHref}
            label="Pesan"
            icon={<MessageIcon className="h-6 w-6" />}
            activeIcon={<MessageIconActive className="h-6 w-6" />}
            isActive={pathname === messagesHref}
          />
          <NavIconLink
            href={dashboardHref}
            label="Dashboard"
            icon={<DashboardIcon className="h-6 w-6" />}
            activeIcon={<DashboardIconActive className="h-6 w-6" />}
            isActive={pathname === dashboardHref}
          />

          <div className="flex h-10 w-10 items-center justify-center">
            <ProfileAvatar user={user} href={profileHref} size={26} />
          </div>

          {createJobHref ? (
            <Link
              href={createJobHref}
              className="ml-1 inline-block shrink-0 rounded-full bg-gradient-to-r from-[#0A66C2] to-[#0078F0] px-4 py-2 text-[12px] font-medium whitespace-nowrap text-[#FAFAFA] transition-all duration-200 hover:scale-[1.04] hover:brightness-110 hover:shadow-md hover:shadow-[#0C7FF2]/30 active:scale-95 sm:ml-2"
            >
              {createJobLabel}
            </Link>
          ) : null}
        </nav>
      </div>

      <form onSubmit={handleSubmit} className="border-t border-[#eef0f2] px-4 py-2.5 sm:hidden">
        <div className="flex items-center gap-2.5 rounded-full border border-[#e0e0e0] bg-white px-4 py-3 focus-within:border-[#0C7FF2]">
          <SearchIcon className="h-4.5 w-4.5 shrink-0 text-[#a6a6a6]" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={searchPlaceholder}
            aria-label={searchPlaceholder}
            className="w-full min-w-0 bg-transparent text-[13px] text-[#12161c] outline-none placeholder:text-[#74767e]"
          />
        </div>
      </form>
    </header>
  );
}

function NavIconLink({
  href,
  label,
  badge,
  icon,
  activeIcon,
  isActive = false,
}: {
  href: string;
  label: string;
  badge?: number;
  icon: ReactNode;
  /** Shown crossfaded in on hover/focus in place of `icon`, e.g. a colored variant. */
  activeIcon?: ReactNode;
  /** True while the visitor is already on this link's own page — keeps `activeIcon` shown permanently, not just on hover. */
  isActive?: boolean;
}) {
  return (
    <Link
      href={href}
      aria-label={label}
      title={label}
      aria-current={isActive ? "page" : undefined}
      className="group relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-transform duration-200 hover:scale-110 active:scale-95"
    >
      {activeIcon ? (
        <span className="relative flex h-6 w-6 items-center justify-center">
          <span
            className={`absolute inset-0 flex items-center justify-center transition-opacity duration-150 group-focus-visible:opacity-0 ${
              isActive ? "opacity-0" : "group-hover:opacity-0"
            }`}
          >
            {icon}
          </span>
          <span
            className={`absolute inset-0 flex items-center justify-center transition-opacity duration-150 group-focus-visible:opacity-100 ${
              isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
            }`}
          >
            {activeIcon}
          </span>
        </span>
      ) : (
        icon
      )}
      {badge ? (
        <span className="absolute top-1.5 right-1.5 flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#f97316] opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#f97316] ring-2 ring-white" />
        </span>
      ) : null}
    </Link>
  );
}
