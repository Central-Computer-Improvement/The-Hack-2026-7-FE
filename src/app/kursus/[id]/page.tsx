"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import CategoryFilterBar from "@/components/layout/CategoryFilterBar";
import RelatedCourseCard from "@/components/kursus/RelatedCourseCard";
import { StarIcon, StarHalfIcon, StarEmptyIcon } from "@/components/home/homeIcons";
import { inter, plusJakartaSans } from "@/lib/fonts";
import { getStoredUser, type AuthUser } from "@/lib/api";
import {
  COURSE_CATEGORY_TABS,
  buildBelajarKursusLinkDropdown,
  getCourseMeta,
  getRelatedCourses,
  type CourseListing,
} from "@/components/kursus/coursesData";
import { getCourses } from "@/lib/api/courses";
import CoursePlayer from "@/components/kursus/CoursePlayer";
import { buildCariKerjaLinkDropdown } from "@/components/lowongan/jobsData";
import { getQuizForCategory } from "@/components/kursus/quizData";
import { getUserRating, isCourseCompleted, markCourseCompleted, setUserRating } from "@/components/kursus/courseProgress";
import CourseQuiz from "@/components/kursus/CourseQuiz";
import StarRating from "@/components/kursus/StarRating";

function subscribeToSession() {
  return () => {};
}

function getServerSnapshot(): AuthUser | null {
  return null;
}

export default function KursusDetailPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const user = useSyncExternalStore(subscribeToSession, getStoredUser, getServerSnapshot);
  const [isMounted, setIsMounted] = useState(false);
  const [allCourses, setAllCourses] = useState<CourseListing[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showRatingPicker, setShowRatingPicker] = useState(false);
  /**
   * Progress and rating live in localStorage keyed by course id, but the
   * course itself only exists after the fetch resolves — so they're read
   * during render (cheap, and this tree only renders client-side) and
   * overridden in memory once the visitor acts, rather than synced through an
   * effect. Scoped by id so navigating to another course doesn't inherit it.
   */
  const [progressOverride, setProgressOverride] = useState<{
    courseId: string;
    completed?: boolean;
    rating?: number;
  } | null>(null);

  // Fetches the whole catalogue rather than just this course, because the
  // "Kursus Yang Serupa" section below needs the others anyway.
  const course = allCourses.find((c) => c.id === params.id);

  useEffect(() => {
    const timer = setTimeout(() => setIsMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isMounted && !user) {
      router.replace("/login");
    }
  }, [isMounted, user, router]);

  useEffect(() => {
    if (!isMounted || !user) return;
    let cancelled = false;

    getCourses()
      .then((data) => {
        if (!cancelled) setAllCourses(data);
      })
      .catch(() => {
        // Falls through to the "not found" state below, which already offers
        // a way back to the catalogue.
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [isMounted, user]);

  const override = progressOverride?.courseId === course?.id ? progressOverride : null;
  const completed = override?.completed ?? (course ? isCourseCompleted(course.id) : false);
  const userRating = override?.rating ?? (course ? getUserRating(course.id) : 0);

  if (!isMounted || !user) {
    return null;
  }

  if (isLoading) {
    return (
      <div
        className={`${inter.variable} ${plusJakartaSans.variable} flex min-h-screen flex-col bg-[#f9fafb] font-[family-name:var(--font-inter)]`}
      >
        <Navbar
          user={{ name: user.name }}
          notificationCount={0}
          navDropdowns={[buildCariKerjaLinkDropdown(), buildBelajarKursusLinkDropdown()]}
        />
        <main className="mx-auto flex w-full max-w-[840px] flex-1 flex-col gap-6 px-4 pt-6 pb-12 sm:px-6">
          <div className="h-[455px] animate-pulse rounded-[8px] bg-[#f3f4f6]" />
          <div className="h-10 w-2/3 animate-pulse rounded bg-[#f3f4f6]" />
          <div className="h-20 animate-pulse rounded bg-[#f3f4f6]" />
        </main>
      </div>
    );
  }

  if (!course) {
    return (
      <div
        className={`${inter.variable} ${plusJakartaSans.variable} flex min-h-screen flex-col bg-[#f9fafb] font-[family-name:var(--font-inter)]`}
      >
        <Navbar
          user={{ name: user.name }}
          notificationCount={0}
          navDropdowns={[buildCariKerjaLinkDropdown(), buildBelajarKursusLinkDropdown()]}
        />
        <main className="mx-auto flex w-full max-w-[720px] flex-1 flex-col items-center justify-center gap-3 px-4 py-20 text-center">
          <p className="text-[18px] font-semibold text-[#12161c]">Kursus tidak ditemukan</p>
          <Link href="/kursus" className="text-[14px] font-semibold text-[#0C7FF2] no-underline hover:text-[#0a6cd1]">
            ← Kembali ke daftar kursus
          </Link>
        </main>
      </div>
    );
  }

  function markDone() {
    if (!course || completed) return;
    markCourseCompleted(course.id);
    setProgressOverride((prev) => ({ ...prev, courseId: course.id, completed: true }));
  }

  function handleRate(value: number) {
    if (!course) return;
    setUserRating(course.id, value);
    setProgressOverride((prev) => ({ ...prev, courseId: course.id, rating: value }));
    // Collapse back to a compact summary once a rating is picked — no need
    // to keep the 5-star picker open taking up space.
    setShowRatingPicker(false);
  }

  const quizQuestions = course.format === "Quiz" ? getQuizForCategory(course.category) : undefined;
  const meta = getCourseMeta(course.title);
  const relatedCourses = getRelatedCourses(course, allCourses);

  return (
    <div
      className={`${inter.variable} ${plusJakartaSans.variable} flex min-h-screen flex-col bg-[#f9fafb] font-[family-name:var(--font-inter)]`}
    >
      <Navbar
        user={{ name: user.name }}
        notificationCount={0}
        navDropdowns={[buildCariKerjaLinkDropdown(), buildBelajarKursusLinkDropdown()]}
      />
      <CategoryFilterBar
        categories={COURSE_CATEGORY_TABS}
        active={course.category}
        onSelect={(category) =>
          router.push(category ? `/kursus?category=${encodeURIComponent(category)}` : "/kursus")
        }
      />

      <main className="mx-auto flex w-full max-w-[840px] flex-1 flex-col px-4 pt-6 pb-12 sm:px-6">
        <div className="flex w-full flex-col gap-6">
          {/* Format-specific content (Full Width) */}
          <div className="flex flex-col gap-4">
            <div className="flex flex-col bg-black lg:h-[455px] rounded-[8px] border-2 border-[#E0E0E0] overflow-hidden">
              {course.format === "Video" ? (
                <CoursePlayer
                  videoUrl={course.videoSrc}
                  title={course.title}
                  posterUrl={course.imageSrc}
                  onEnded={markDone}
                />
              ) : quizQuestions ? (
                <div className="bg-white h-full overflow-y-auto">
                  <CourseQuiz
                    questions={quizQuestions}
                    title={course.title}
                    imageSrc={course.imageSrc}
                    authorName={meta.authorName}
                    onPass={markDone}
                  />
                </div>
              ) : (
                <div className="bg-white h-full">
                  <p className="p-4 text-[14px] text-[#9ca3af] sm:p-6">Quiz belum tersedia untuk kategori ini.</p>
                </div>
              )}
            </div>
          </div>

          {/* Title, Author, Date, Description (Full Width) */}
          <div className="mt-6 flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h1 className="text-[28px] leading-tight font-bold text-[#0A66C2] sm:text-[36px] sm:leading-[45px]">
                {course.title}
              </h1>
              <span className="shrink-0 text-[14px] font-medium text-[#0A66C2]">{meta.authorName}</span>
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-[16px] leading-[20px] text-[#333333]">{course.description}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_320px] mt-8">
            {/* Left side (Recommendations only) */}
            <div className="flex flex-col gap-4">
              {relatedCourses.length > 0 ? (
                <div className="flex flex-col gap-4">
                  <h2 className="text-[24px] font-bold text-[#0A66C2]">Kursus Yang Serupa</h2>
                  <div className="flex flex-col gap-3">
                    {relatedCourses.map((related) => (
                      <RelatedCourseCard key={related.id} course={related} />
                    ))}
                  </div>
                </div>
              ) : null}
            </div>

            {/* Sidebar (Right side) */}
            <aside className="relative flex h-fit flex-col gap-5 rounded-[8px] bg-[#FAFAFA] p-6 border border-[#E0E0E0] shadow-[0px_34px_14px_rgba(0,0,0,0.01),0px_19px_11px_rgba(0,0,0,0.03),0px_8px_8px_rgba(0,0,0,0.04),0px_2px_5px_rgba(0,0,0,0.05)] lg:sticky lg:top-24">
              <h2 className="text-[20px] font-bold text-[#0A66C2]">Tentang Kursus</h2>

              <div className="flex flex-col gap-1">
                <p className="text-[16px] font-bold text-[#0A66C2]">Tingkat Kemahiran</p>
                <p className="text-[14px] text-[#333333] font-bold">{meta.skillLevel}</p>
              </div>

              <div className="flex flex-col gap-1">
                <p className="text-[16px] font-bold text-[#0A66C2]">Karir Terkait</p>
                <ul className="flex flex-col gap-1">
                  {meta.relatedCareers.map((career) => (
                    <li key={career} className="text-[14px] text-[#333333] font-normal">
                      {career}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-1">
                <p className="text-[16px] font-bold text-[#0A66C2]">Perangkat Lunak Terkait</p>
                <p className="text-[14px] text-[#333333] font-normal">{meta.software.join(", ")}</p>
              </div>

              <div className="flex flex-col gap-1">
                <p className="text-[16px] font-bold text-[#0A66C2]">Penilaian</p>
                <div className="flex items-center gap-1.5 text-[#2FBAEF]">
                  {Array.from({ length: 5 }).map((_, i) => {
                    const r = parseFloat(course.rating);
                    if (r >= i + 1) return <StarIcon key={i} className="h-5 w-5" />;
                    if (r >= i + 0.5) return <StarHalfIcon key={i} className="h-5 w-5" />;
                    return <StarEmptyIcon key={i} className="h-5 w-5 text-[#A6A6A6]" />;
                  })}
                  <span className="text-[14px] font-semibold text-[#333333]">{course.rating}</span>
                </div>
              </div>

              {/* Beri Penilaian: closed → button; open → one-line label+stars;
                  already rated → one-line summary with an "Ubah" link. Only
                  ever one row tall, and picking a star auto-collapses it
                  back down instead of leaving the picker open forever. */}
              <AnimatePresence mode="wait" initial={false}>
                {showRatingPicker ? (
                  <motion.div
                    key="picker"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.15 } }}
                    transition={{ type: "spring", bounce: 0.4, duration: 0.4 }}
                    className="flex items-center justify-between gap-3 rounded-[8px] border border-[#E0E0E0] bg-[#F0F9FF] px-3 py-1.5"
                  >
                    <span className="shrink-0 text-[13.5px] font-bold text-[#0A66C2]">Rating Kamu</span>
                    <StarRating value={userRating} onChange={handleRate} />
                  </motion.div>
                ) : userRating > 0 ? (
                  <motion.div
                    key="summary"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.15 } }}
                    transition={{ type: "spring", bounce: 0.4, duration: 0.4 }}
                    className="flex items-center justify-between gap-3"
                  >
                    <span className="text-[13.5px] font-semibold text-[#10b981]">
                      Rating kamu tersimpan: {userRating}/5 ✓
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowRatingPicker(true)}
                      className="shrink-0 text-[13px] font-semibold text-[#0A66C2] hover:underline"
                    >
                      Ubah
                    </button>
                  </motion.div>
                ) : (
                  <motion.button
                    key="button"
                    type="button"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.15 } }}
                    transition={{ type: "spring", bounce: 0.4, duration: 0.4 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setShowRatingPicker(true)}
                    className="w-full rounded-[8px] bg-[#0078F0] px-4 py-1.5 text-center text-[14px] font-medium text-[#FAFAFA]"
                  >
                    Beri Penilaian
                  </motion.button>
                )}
              </AnimatePresence>

              <div className="flex flex-col gap-1">
                <p className="text-[16px] font-bold text-[#0A66C2] leading-[22px]">Sudah yakin dengan kemampuanmu?</p>
                <p className="text-[14px] text-[#333333]">
                  Ayo{" "}
                  <Link
                    href={`/manajemen-lowongan?category=${encodeURIComponent(course.category)}`}
                    className="font-bold text-[#0A66C2] hover:underline"
                  >
                    Lamar
                  </Link>{" "}
                  dan dapatkan penghasilan
                </p>
              </div>
            </aside>
          </div>
        </div>
      </main>
    </div>
  );
}
