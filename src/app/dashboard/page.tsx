"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import CategoryFilterBar from "@/components/layout/CategoryFilterBar";
import DashboardTabs, { type DashboardTab } from "@/components/dashboard/DashboardTabs";
import JobFilterBar from "@/components/lowongan/JobFilterBar";
import JobGrid from "@/components/lowongan/JobGrid";
import {
  ALL_CATEGORY,
  DEFAULT_FILTERS as DEFAULT_JOB_FILTERS,
  JOB_CATEGORY_TABS,
  buildCariKerjaLinkDropdown,
  type JobFilters,
} from "@/components/lowongan/jobsData";
import { getJobPostings } from "@/lib/api/jobPostings";
import type { JobPosting } from "@/types/application";
import KursusFilter from "@/components/kursus/KursusFilter";
import KursusGrid from "@/components/kursus/KursusGrid";
import {
  DEFAULT_FILTERS as DEFAULT_COURSE_FILTERS,
  buildBelajarKursusLinkDropdown,
  type CourseFilters,
  type CourseListing,
} from "@/components/kursus/coursesData";
import { getCourses } from "@/lib/api/courses";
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
  const [allJobs, setAllJobs] = useState<JobPosting[]>([]);
  const [allCourses, setAllCourses] = useState<CourseListing[]>([]);
  const [isLoadingJobs, setIsLoadingJobs] = useState(true);
  const [jobsError, setJobsError] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isMounted && !user) {
      router.replace("/login");
    }
  }, [isMounted, user, router]);

  // Saved jobs are stored as bare ids, so the listing has to be fetched to
  // resolve them into something renderable. There's no "get many by id"
  // endpoint, so this pulls the listing and matches locally.
  useEffect(() => {
    if (!isMounted || !user) return;
    let cancelled = false;

    getCourses()
      .then((data) => {
        if (!cancelled) setAllCourses(data);
      })
      .catch(() => {
        // Job errors already surface below; one message is enough.
      });

    getJobPostings()
      .then((data) => {
        if (cancelled) return;
        setAllJobs(data);
        setJobsError(null);
      })
      .catch(() => {
        if (!cancelled) setJobsError("Gagal memuat lowongan tersimpan.");
      })
      .finally(() => {
        if (!cancelled) setIsLoadingJobs(false);
      });

    return () => {
      cancelled = true;
    };
  }, [isMounted, user]);

  if (!isMounted || !user) {
    return null;
  }

  const savedJobs = allJobs.filter((job) => savedJobIds.includes(String(job.id)));
  const savedCourses = allCourses.filter((course) => savedCourseIds.includes(course.id));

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
      <CategoryFilterBar
        categories={JOB_CATEGORY_TABS}
        active={
          (tab === "pekerjaan" ? jobFilters.category : courseFilters.category) === ALL_CATEGORY
            ? undefined
            : tab === "pekerjaan"
              ? jobFilters.category
              : courseFilters.category
        }
        onSelect={(category) =>
          tab === "pekerjaan"
            ? setJobFilters((current) => ({ ...current, category: category ?? ALL_CATEGORY }))
            : setCourseFilters((current) => ({ ...current, category: category ?? ALL_CATEGORY }))
        }
      />

      <main className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col gap-6 px-4 pt-6 pb-12 sm:px-6 lg:px-[120px]">
        <DashboardTabs active={tab} onChange={setTab} />

        {tab === "pekerjaan" ? (
          <>
            <JobFilterBar filters={jobFilters} onChange={setJobFilters} />
            <JobGrid
              jobs={savedJobs}
              manageable
              filters={jobFilters}
              isLoading={isLoadingJobs}
              error={jobsError}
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
              courses={savedCourses}
              filters={courseFilters}
              isLoading={isLoadingJobs}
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
