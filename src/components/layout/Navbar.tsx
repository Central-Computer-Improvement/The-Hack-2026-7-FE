"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import Logo from "@/components/auth/Logo";
import NavDropdown, { type NavDropdownItem } from "./NavDropdown";
import ProfileAvatar, { type NavbarUser } from "./ProfileAvatar";
import {
  BellIcon,
  BellIconActive,
  HomeIcon,
  HomeIconActive,
  MessageIcon,
  MessageIconActive,
  SearchIcon,
} from "./icons";

export type { NavbarUser };
export type { NavDropdownItem };

export type NavDropdownConfig = {
  label: string;
  items: NavDropdownItem[];
};

const DEFAULT_NAV_DROPDOWNS: NavDropdownConfig[] = [
  {
    label: "Cari Kerja",
    items: [
      { label: "Semua Lowongan", href: "/jobs" },
      { label: "Lowongan Magang", href: "/jobs?type=internship" },
      { label: "Berdasarkan Lokasi", href: "/jobs?filter=location" },
      { label: "Perusahaan Terverifikasi", href: "/companies" },
    ],
  },
  {
    label: "Belajar Kursus",
    items: [
      { label: "Semua Kursus", href: "/courses" },
      { label: "Kursus Gratis", href: "/courses?filter=free" },
      { label: "Sertifikasi", href: "/courses?filter=certified" },
      { label: "Kelas Populer", href: "/courses?filter=popular" },
    ],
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
  /** Overrides the profile link (defaults to `/profile` when logged in, `/login` when not). */
  profileHref?: string;
  searchPlaceholder?: string;
  /** Called with the trimmed query when the search form is submitted. */
  onSearch?: (query: string) => void;
  /** Dropdown menus shown next to the logo (defaults to "Cari Kerja" / "Belajar Kursus"). Pass `[]` to hide. */
  navDropdowns?: NavDropdownConfig[];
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
  profileHref,
  searchPlaceholder = "Cari pekerjaan impianmu",
  onSearch,
  navDropdowns = DEFAULT_NAV_DROPDOWNS,
  className = "",
}: NavbarProps) {
  const [query, setQuery] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSearch?.(query.trim());
  }

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b border-[#eef0f2] bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80 ${className}`}
    >
      <div className="flex h-16 w-full items-center gap-4 px-4 sm:gap-8 sm:px-6 lg:px-8">
        <Link href={homeHref} className="shrink-0" aria-label="GraduMate - Beranda">
          <Logo />
        </Link>

        {navDropdowns.length > 0 ? (
          <div className="hidden shrink-0 items-center gap-1 lg:flex">
            {navDropdowns.map((dropdown) => (
              <NavDropdown key={dropdown.label} label={dropdown.label} items={dropdown.items} />
            ))}
          </div>
        ) : null}

        <form onSubmit={handleSubmit} className="hidden min-w-0 flex-1 sm:block">
          <div className="flex max-w-xl items-center gap-2.5 rounded-full border border-[#e5e7eb] bg-[#f9fafb] px-4 py-2.5 transition-colors focus-within:border-[#0e7490] focus-within:bg-white">
            <SearchIcon className="h-4.5 w-4.5 shrink-0 text-[#9aa1a9]" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={searchPlaceholder}
              aria-label={searchPlaceholder}
              className="w-full min-w-0 bg-transparent text-[14.5px] text-[#12161c] outline-none placeholder:text-[#9aa1a9]"
            />
          </div>
        </form>

        <nav className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2.5" aria-label="Navigasi utama">
          <NavIconLink
            href={homeHref}
            label="Beranda"
            icon={<HomeIcon className="h-6 w-6" />}
            activeIcon={<HomeIconActive className="h-6 w-6" />}
          />
          <NavIconLink
            href={notificationsHref}
            label="Notifikasi"
            badge={notificationCount}
            icon={<BellIcon className="h-6 w-6" />}
            activeIcon={<BellIconActive className="h-6 w-6" />}
          />
          <NavIconLink
            href={messagesHref}
            label="Pesan"
            icon={<MessageIcon className="h-6 w-6" />}
            activeIcon={<MessageIconActive className="h-6 w-6" />}
          />

          <div className="mx-1 h-6 w-px bg-[#e5e7eb] sm:mx-2" aria-hidden="true" />

          <ProfileAvatar user={user} href={profileHref} size={38} />
        </nav>
      </div>

      {/* Compact search row for small screens, where the inline bar is hidden. */}
      <form onSubmit={handleSubmit} className="border-t border-[#eef0f2] px-4 py-2.5 sm:hidden">
        <div className="flex items-center gap-2.5 rounded-full border border-[#e5e7eb] bg-[#f9fafb] px-4 py-2.5 focus-within:border-[#0e7490] focus-within:bg-white">
          <SearchIcon className="h-4.5 w-4.5 shrink-0 text-[#9aa1a9]" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={searchPlaceholder}
            aria-label={searchPlaceholder}
            className="w-full min-w-0 bg-transparent text-[14.5px] text-[#12161c] outline-none placeholder:text-[#9aa1a9]"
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
}: {
  href: string;
  label: string;
  badge?: number;
  icon: ReactNode;
  /** Shown crossfaded in on hover/focus in place of `icon`, e.g. a colored variant. */
  activeIcon?: ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-label={label}
      title={label}
      className="group relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-[#f3f4f6]"
    >
      {activeIcon ? (
        <span className="relative flex h-6 w-6 items-center justify-center">
          <span className="absolute inset-0 flex items-center justify-center transition-opacity duration-150 group-hover:opacity-0 group-focus-visible:opacity-0">
            {icon}
          </span>
          <span className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100">
            {activeIcon}
          </span>
        </span>
      ) : (
        icon
      )}
      {badge ? (
        <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[#f97316] ring-2 ring-white" />
      ) : null}
    </Link>
  );
}
