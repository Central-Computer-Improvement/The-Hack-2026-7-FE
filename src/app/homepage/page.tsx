"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import CategoryFilterBar from "@/components/layout/CategoryFilterBar";
import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/home/HeroSection";
import PromoBanners from "@/components/home/PromoBanners";
import { inter, plusJakartaSans } from "@/lib/fonts";
import { getStoredUser, type AuthUser } from "@/lib/api";
import { buildCariKerjaLinkDropdown } from "@/components/lowongan/jobsData";
import { buildBelajarKursusLinkDropdown } from "@/components/kursus/coursesData";
import { getJobPostings } from "@/lib/api/jobPostings";
import { getProfile, type Profile } from "@/lib/api/profile";
import { hasProfileSignal, recommendJobs } from "@/lib/recommendJobs";
import { EMPLOYMENT_TYPE_LABEL } from "@/types/application";
import type { JobRecommendation } from "@/components/home/JobCard";

function subscribeToSession() {
  // The session is only ever written from this same tab (login/register), so
  // there's nothing external to subscribe to yet — this just satisfies the
  // useSyncExternalStore contract.
  return () => {};
}

function getServerSnapshot(): AuthUser | null {
  return null;
}

function formatSalary(salary: string) {
  const value = Number(salary);
  return Number.isFinite(value) ? `IDR ${value.toLocaleString("id-ID")}` : undefined;
}

export default function Homepage() {
  const router = useRouter();
  // This page assumes the visitor is already authenticated — that's what makes
  // "Rekomendasi Karir Sesuai Profil" meaningful. useSyncExternalStore keeps the
  // SSR/hydration pass consistent (always "logged out") and picks up the real
  // localStorage session right after hydrating, without setState-in-effect.
  const user = useSyncExternalStore(subscribeToSession, getStoredUser, getServerSnapshot);
  const [isMounted, setIsMounted] = useState(false);
  const [recommendations, setRecommendations] = useState<JobRecommendation[]>([]);
  const [hint, setHint] = useState<string | undefined>(undefined);
  const [isLoadingRecommendations, setIsLoadingRecommendations] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isMounted && !user) {
      router.replace("/login");
    }
  }, [isMounted, user, router]);

  // Real listings, ranked against the visitor's own skills and education —
  // see lib/recommendJobs.ts for why this doesn't call the AI endpoint.
  useEffect(() => {
    if (!isMounted || !user) return;
    let cancelled = false;

    Promise.all([
      getJobPostings(),
      getProfile().catch<Profile | null>(() => null),
    ])
      .then(([jobs, profile]) => {
        if (cancelled) return;

        setRecommendations(
          recommendJobs(jobs, profile).map(({ job, reasons }) => ({
            id: String(job.id),
            title: job.title,
            description: job.description,
            salary: formatSalary(job.salary),
            schedule: EMPLOYMENT_TYPE_LABEL[job.employment_type],
            featured: reasons.length > 0,
          })),
        );

        setHint(
          hasProfileSignal(profile)
            ? undefined
            : "Lengkapi keahlian di profilmu agar rekomendasi ini lebih sesuai.",
        );
      })
      .catch(() => {
        if (!cancelled) setHint("Gagal memuat rekomendasi. Pastikan server backend berjalan.");
      })
      .finally(() => {
        if (!cancelled) setIsLoadingRecommendations(false);
      });

    return () => {
      cancelled = true;
    };
  }, [isMounted, user]);

  // Don't render until we have mounted and have a user, to prevent hydration mismatches
  // and flashing content.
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
        navDropdowns={[buildCariKerjaLinkDropdown(), buildBelajarKursusLinkDropdown()]}
      />
      {/* Page-specific: only the job/course listing page needs this, so it's
          composed here rather than baked into Navbar itself. */}
      <CategoryFilterBar />

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 pt-6 pb-8 sm:px-6 sm:pt-8 lg:px-8">
        <PromoBanners className="mx-4 lg:mx-20" />
        <HeroSection
          recommendations={recommendations}
          isLoadingRecommendations={isLoadingRecommendations}
          recommendationHint={hint}
        />
      </main>
    </div>
  );
}
