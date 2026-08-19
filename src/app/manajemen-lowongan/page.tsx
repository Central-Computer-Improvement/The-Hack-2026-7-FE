"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Navbar, { DEFAULT_NAV_DROPDOWNS } from "@/components/layout/Navbar";
import CategoryFilterBar from "@/components/layout/CategoryFilterBar";
import CategoryBanner from "@/components/layout/CategoryBanner";
import PillInfoCard from "@/components/layout/PillInfoCard";
import { inter, plusJakartaSans } from "@/lib/fonts";
import { getStoredUser, type AuthUser } from "@/lib/api";
import JobFilterBar from "@/components/lowongan/JobFilterBar";
import JobGrid from "@/components/lowongan/JobGrid";
import {
  ALL_CATEGORY,
  DEFAULT_FILTERS,
  JOB_CATEGORY_TABS,
  buildCariKerjaDropdown,
  type JobFilters,
} from "@/components/lowongan/jobsData";
import { CATEGORY_BANNER_CONTENT, DEFAULT_BANNER_CATEGORY } from "@/components/lowongan/categoryContent";

const RELATED_DEGREES = ["S.Ti", "S.Si", "ST.Ti", "ST.Si", "M.Ti", "M.Si"];

function subscribeToSession() {
  return () => {};
}

function getServerSnapshot(): AuthUser | null {
  return null;
}

export default function ManajemenLowonganPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const user = useSyncExternalStore(subscribeToSession, getStoredUser, getServerSnapshot);
  const [isMounted, setIsMounted] = useState(false);
  // Seeded from ?category= so links from other pages' "Cari Kerja" dropdown
  // (e.g. /kursus, homepage) land here with that category already applied.
  const [filters, setFilters] = useState<JobFilters>(() => ({
    ...DEFAULT_FILTERS,
    category: searchParams.get("category") ?? DEFAULT_FILTERS.category,
  }));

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
    <div
      className={`${inter.variable} ${plusJakartaSans.variable} flex min-h-screen flex-col bg-[#f9fafb] font-[family-name:var(--font-inter)]`}
    >
      <Navbar
        user={{ name: user.name }}
        notificationCount={0}
        navDropdowns={[
          { ...buildCariKerjaDropdown((category) => setFilters((current) => ({ ...current, category }))), active: true },
          // TODO: swap back to buildBelajarKursusLinkDropdown() (cross-links to
          // /kursus?category=...) once that page is ready to ship — kept as the
          // generic default for now so this page doesn't depend on unshipped code.
          ...DEFAULT_NAV_DROPDOWNS.filter((dropdown) => dropdown.label !== "Cari Kerja"),
        ]}
        onSearch={(query) => setFilters((current) => ({ ...current, navSearch: query }))}
      />
      <CategoryFilterBar
        categories={JOB_CATEGORY_TABS}
        active={filters.category === ALL_CATEGORY ? undefined : filters.category}
        onSelect={(category) => setFilters((current) => ({ ...current, category: category ?? ALL_CATEGORY }))}
      />

      <main className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col gap-6 px-4 pt-8 pb-12 sm:px-6 lg:px-[120px]">
        {/* Top Section: Banner & Card */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
          <div className="flex-1">
            <CategoryBanner
              category={filters.category === ALL_CATEGORY ? undefined : filters.category}
              content={CATEGORY_BANNER_CONTENT}
              defaultCategory={DEFAULT_BANNER_CATEGORY}
            />
          </div>
          <div className="shrink-0 lg:w-[296px]">
            <PillInfoCard title="Gelar Terkait" items={RELATED_DEGREES} />
          </div>
        </div>

        {/* Filter Bar */}
        <div className="mt-2 mb-4">
          <JobFilterBar filters={filters} onChange={setFilters} />
        </div>

        {/* Job Grid */}
        <JobGrid manageable filters={filters} />
      </main>
    </div>
  );
}
