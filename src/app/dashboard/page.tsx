"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import DashboardTabs, { type DashboardTab } from "@/components/dashboard/DashboardTabs";
import JobFilterBar from "@/components/lowongan/JobFilterBar";
import JobGrid from "@/components/lowongan/JobGrid";
import { DEFAULT_FILTERS as DEFAULT_JOB_FILTERS, JOB_LISTINGS, buildCariKerjaLinkDropdown, type JobFilters } from "@/components/lowongan/jobsData";
import KursusFilter from "@/components/kursus/KursusFilter";
import KursusGrid from "@/components/kursus/KursusGrid";
import { DEFAULT_FILTERS as DEFAULT_COURSE_FILTERS, COURSE_LISTINGS, buildBelajarKursusLinkDropdown, type CourseFilters } from "@/components/kursus/coursesData";
import { inter, plusJakartaSans } from "@/lib/fonts";
import { getStoredUser, type AuthUser } from "@/lib/api";
import { getSavedIds } from "@/lib/savedItems";

function subscribeToSession() {
  return () => {};
}

function getServerSnapshot(): AuthUser | null {
  return null;
}

/**
 * "Data tersimpan" dashboard — everything saved via the archive toggle on
 * `JobCard` (see `manajemen-lowongan` and `/kursus`), reusing the same
 * Navbar/filter-bar/grid components so it stays visually identical to those
 * listing pages. Reached from the Navbar's "Dashboard" icon.
 */
export default function DashboardPage() {
  const router = useRouter();
  const user = useSyncExternalStore(subscribeToSession, getStoredUser, getServerSnapshot);
  const [isMounted, setIsMounted] = useState(false);
  const [tab, setTab] = useState<DashboardTab>("pekerjaan");

  // Saved ids live in localStorage (no backend yet, see `src/lib/savedItems.ts`).
  // Lazily seeded on first render — safe even though it reads `window`
  // because this page renders `null` until `isMounted` flips true below, so
  // the mismatched server/client value never actually reaches the DOM.
  const [savedJobIds, setSavedJobIds] = useState<string[]>(() => getSavedIds("job"));
  const [savedCourseIds, setSavedCourseIds] = useState<string[]>(() => getSavedIds("course"));
  const [jobFilters, setJobFilters] = useState<JobFilters>(DEFAULT_JOB_FILTERS);
  const [courseFilters, setCourseFilters] = useState<CourseFilters>(DEFAULT_COURSE_FILTERS);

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

  const savedJobs = JOB_LISTINGS.filter((job) => savedJobIds.includes(job.id));
  const savedCourses = COURSE_LISTINGS.filter((course) => savedCourseIds.includes(course.id));

  return (
    <div
      className={`${inter.variable} ${plusJakartaSans.variable} flex min-h-screen flex-col bg-[#f9fafb] font-[family-name:var(--font-inter)]`}
    >
      <Navbar
        user={{ name: user.name }}
        notificationCount={0}
        navDropdowns={[buildCariKerjaLinkDropdown(), buildBelajarKursusLinkDropdown()]}
        onSearch={(query) =>
          tab === "pekerjaan"
            ? setJobFilters((current) => ({ ...current, navSearch: query }))
            : setCourseFilters((current) => ({ ...current, navSearch: query }))
        }
      />

      <main className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col gap-6 px-4 pt-8 pb-12 sm:px-6 lg:px-[120px]">
        <div>
          <h1 className="text-[22px] font-bold text-[#12161c]">Dashboard</h1>
          <p className="mt-1 text-[13.5px] text-[#667085]">Lowongan dan kursus yang sudah kamu simpan.</p>
        </div>

        <div className="flex justify-center">
          <DashboardTabs active={tab} onChange={setTab} />
        </div>

        {tab === "pekerjaan" ? (
          <>
            <JobFilterBar filters={jobFilters} onChange={setJobFilters} />
            <JobGrid
              manageable
              filters={jobFilters}
              items={savedJobs}
              onItemToggle={(id, saved) => {
                if (!saved) setSavedJobIds((current) => current.filter((savedId) => savedId !== id));
              }}
              emptyState={
                savedJobs.length === 0
                  ? {
                      title: "Belum ada lowongan yang disimpan",
                      subtitle: "Jelajahi lowongan di Cari Kerja dan simpan yang kamu suka lewat ikon arsip.",
                    }
                  : undefined
              }
            />
          </>
        ) : (
          <>
            <KursusFilter filters={courseFilters} onChange={setCourseFilters} />
            <KursusGrid
              filters={courseFilters}
              items={savedCourses}
              onItemToggle={(id, saved) => {
                if (!saved) setSavedCourseIds((current) => current.filter((savedId) => savedId !== id));
              }}
              emptyState={
                savedCourses.length === 0
                  ? {
                      title: "Belum ada kursus yang disimpan",
                      subtitle: "Jelajahi Belajar Kursus dan simpan yang kamu suka lewat ikon arsip.",
                    }
                  : undefined
              }
            />
          </>
        )}
      </main>
    </div>
  );
}
