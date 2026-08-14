import Link from "next/link";
import Logo from "@/components/auth/Logo";
import NavDropdown, { type NavDropdownItem } from "@/components/layout/NavDropdown";

export type LandingNavDropdown = {
  label: string;
  items: NavDropdownItem[];
};

const DEFAULT_DROPDOWNS: LandingNavDropdown[] = [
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

/**
 * Navbar for anonymous visitors on the public landing page — dropdown menus
 * plus Daftar/Masuk, no search bar or account icons (those only make sense
 * once someone's actually signed in, which is what `/homepage` is for).
 */
export default function LandingNavbar({
  dropdowns = DEFAULT_DROPDOWNS,
  className = "",
}: {
  dropdowns?: LandingNavDropdown[];
  className?: string;
}) {
  return (
    <header className={`sticky top-0 z-40 w-full border-b border-[#eef0f2] bg-white/95 backdrop-blur ${className}`}>
      <div className="flex h-16 w-full items-center gap-6 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="shrink-0" aria-label="GraduMate - Beranda">
          <Logo />
        </Link>

        <div className="hidden shrink-0 items-center gap-1 lg:flex">
          {dropdowns.map((dropdown) => (
            <NavDropdown key={dropdown.label} label={dropdown.label} items={dropdown.items} />
          ))}
        </div>

        <nav className="ml-auto flex shrink-0 items-center gap-3" aria-label="Autentikasi">
          <Link
            href="/register"
            className="rounded-full border-[1.5px] border-[#0C7FF2] px-4 py-2 text-[13.5px] font-semibold text-[#0C7FF2] transition-colors hover:bg-[#0C7FF2]/5"
          >
            Daftar
          </Link>
          <Link
            href="/login"
            className="rounded-full bg-[#0C7FF2] px-4 py-2 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#0a6cd1]"
          >
            Masuk
          </Link>
        </nav>
      </div>
    </header>
  );
}
