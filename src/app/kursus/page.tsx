"use client";

import { Suspense, useEffect, useState, useSyncExternalStore } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import CategoryFilterBar from "@/components/layout/CategoryFilterBar";
import CategoryBanner from "@/components/layout/CategoryBanner";
import PillInfoCard from "@/components/layout/PillInfoCard";
import { inter, plusJakartaSans } from "@/lib/fonts";
import { getStoredUser, type AuthUser } from "@/lib/api";
import KursusFilter from "@/components/kursus/KursusFilter";
import KursusGrid from "@/components/kursus/KursusGrid";
import {
  ALL_CATEGORY,
  COURSE_CATEGORY_TABS,
  DEFAULT_FILTERS,
  FORMAT_OPTIONS,
  buildBelajarKursusDropdown,
  type CourseFilters,
} from "@/components/kursus/coursesData";
import { COURSE_CATEGORY_BANNER_CONTENT, DEFAULT_COURSE_BANNER_CATEGORY } from "@/components/kursus/courseCategoryContent";
import { buildCariKerjaLinkDropdown } from "@/components/lowongan/jobsData";
import { getCourses } from "@/lib/api/courses";
import type { CourseListing } from "@/components/kursus/coursesData";

function subscribeToSession() {
  return () => {};
}

function getServerSnapshot(): AuthUser | null {
  return null;
}

// FORMAT_OPTIONS' first entry is the "Semua Format" sentinel — the side card
// only lists the real formats.
const FORMAT_PILLS = FORMAT_OPTIONS.slice(1);

function KursusPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const user = useSyncExternalStore(subscribeToSession, getStoredUser, getServerSnapshot);
  const [isMounted, setIsMounted] = useState(false);
  // Seeded from ?category= so links from other pages' "Belajar Kursus"
  // dropdown (e.g. /manajemen-lowongan, homepage) land here with that
  // category already applied.
  const [filters, setFilters] = useState<CourseFilters>(() => ({
    ...DEFAULT_FILTERS,
    category: searchParams.get("category") ?? DEFAULT_FILTERS.category,
  }));
  const [courses, setCourses] = useState<CourseListing[]>([]);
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

  // The catalogue is fetched once; the filter bar narrows it client-side so
  // switching a pill does not re-request on every keystroke.
  useEffect(() => {
    if (!isMounted || !user) return;
    let cancelled = false;

    getCourses()
      .then((data) => {
        if (cancelled) return;
        setCourses(data);
        setError(null);
      })
      .catch(() => {
        if (!cancelled) setError("Gagal memuat kursus.");
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [isMounted, user]);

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
          buildCariKerjaLinkDropdown(),
          {
            ...buildBelajarKursusDropdown((category) => setFilters((current) => ({ ...current, category }))),
            active: true,
          },
        ]}
        onSearch={(query) => setFilters((current) => ({ ...current, navSearch: query }))}
      />
      <CategoryFilterBar
        categories={COURSE_CATEGORY_TABS}
        active={filters.category === ALL_CATEGORY ? undefined : filters.category}
        onSelect={(category) => setFilters((current) => ({ ...current, category: category ?? ALL_CATEGORY }))}
      />

      <main className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col gap-6 px-4 pt-8 pb-12 sm:px-6 lg:px-[120px]">
        {/* Top Section: Banner & Card */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
          <div className="flex-1">
            <CategoryBanner
              category={filters.category === ALL_CATEGORY ? undefined : filters.category}
              content={COURSE_CATEGORY_BANNER_CONTENT}
              defaultCategory={DEFAULT_COURSE_BANNER_CATEGORY}
            />
          </div>
          <div className="shrink-0 lg:w-[296px]">
            <PillInfoCard title="Format Tersedia" items={FORMAT_PILLS} />
          </div>
        </div>

        {/* Filter Bar */}
        <div className="mt-2 mb-4">
          <KursusFilter filters={filters} onChange={setFilters} />
        </div>

        {/* Grid of courses */}
        <KursusGrid
          courses={courses}
          filters={filters}
          isLoading={isLoading}
          error={error}
          emptyState={{
            title: "Belum ada kursus",
            subtitle: "Belum ada kursus yang tersedia, atau tidak ada yang cocok dengan filtermu.",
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
export default function KursusPage() {
  return (
    <Suspense fallback={null}>
      <KursusPageContent />
    </Suspense>
  );
}
