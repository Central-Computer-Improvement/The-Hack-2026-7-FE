"use client";

import { Suspense, useEffect, useState, useSyncExternalStore } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import CategoryFilterBar from "@/components/layout/CategoryFilterBar";
import CategoryBanner from "@/components/layout/CategoryBanner";
import PillInfoCard from "@/components/layout/PillInfoCard";
import { inter, plusJakartaSans } from "@/lib/fonts";
import { getStoredUser, type AuthUser } from "@/lib/api";
import JobFilterBar from "@/components/lowongan/JobFilterBar";
import JobGrid from "@/components/lowongan/JobGrid";
import {
  ALL_CATEGORY,
  ALL_DURATION,
  ALL_LOCATION,
  DEFAULT_FILTERS,
  JOB_CATEGORY_TABS,
  buildCariKerjaDropdown,
  toEmploymentType,
  type JobFilters,
} from "@/components/lowongan/jobsData";
import { buildBelajarKursusLinkDropdown } from "@/components/kursus/coursesData";
import { CATEGORY_BANNER_CONTENT, DEFAULT_BANNER_CATEGORY } from "@/components/lowongan/categoryContent";
import { getRelatedDegrees } from "@/components/lowongan/relatedDegrees";
import { getJobPostings } from "@/lib/api/jobPostings";
import type { JobPosting } from "@/types/application";

function subscribeToSession() {
  return () => {};
}

function getServerSnapshot(): AuthUser | null {
  return null;
}

function ManajemenLowonganPageContent() {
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
  const [jobs, setJobs] = useState<JobPosting[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isMounted && !user) {
      router.replace("/login");
    }
  }, [isMounted, user, router]);

  // Refetch whenever a filter the backend understands changes. Only
  // `navSearch` is left to JobGrid to narrow client-side.
  useEffect(() => {
    if (!isMounted || !user) return;
    let cancelled = false;

    getJobPostings({
      search: filters.search || undefined,
      category: filters.category === ALL_CATEGORY ? undefined : filters.category,
      location: filters.location === ALL_LOCATION ? undefined : filters.location,
      employment_type: filters.duration === ALL_DURATION ? undefined : toEmploymentType(filters.duration),
    })
      .then((data) => {
        if (cancelled) return;
        setJobs(data);
        setError(null);
      })
      .catch(() => {
        if (!cancelled) setError("Gagal memuat lowongan.");
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [isMounted, user, filters.search, filters.category, filters.location, filters.duration]);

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
          buildBelajarKursusLinkDropdown(),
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
            <PillInfoCard
              title="Gelar Terkait"
              items={getRelatedDegrees(filters.category === ALL_CATEGORY ? undefined : filters.category)}
            />
          </div>
        </div>

        {/* Filter Bar */}
        <div className="mt-2 mb-4">
          <JobFilterBar filters={filters} onChange={setFilters} />
        </div>

        {/* Job Grid */}
        <JobGrid
          jobs={jobs}
          manageable
          filters={filters}
          isLoading={isLoading}
          error={error}
          emptyState={{
            title: "Belum ada lowongan",
            subtitle: "Belum ada lowongan yang dipasang, atau tidak ada yang cocok dengan filtermu.",
          }}
        />
      </main>
    </div>
  );
}

/**
 * useSearchParams() forces a client-side bailout, which Next requires a
 * Suspense boundary for — without one `next build` fails to prerender this
 * route entirely.
 */
export default function ManajemenLowonganPage() {
  return (
    <Suspense fallback={null}>
      <ManajemenLowonganPageContent />
    </Suspense>
  );
}
