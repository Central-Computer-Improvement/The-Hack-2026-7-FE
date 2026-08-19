"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import { inter, plusJakartaSans } from "@/lib/fonts";
import { getStoredUser, type AuthUser } from "@/lib/api";
import { buildBelajarKursusLinkDropdown, getCourseById } from "@/components/kursus/coursesData";
import { buildCariKerjaLinkDropdown } from "@/components/lowongan/jobsData";
import { getQuizForCategory } from "@/components/kursus/quizData";
import { isCourseCompleted, markCourseCompleted } from "@/components/kursus/courseProgress";
import CourseQuiz from "@/components/kursus/CourseQuiz";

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
  const course = getCourseById(params.id);

  const [isMounted, setIsMounted] = useState(false);
  // Seeded straight from localStorage on first render — no effect needed
  // since `course` is already known synchronously above (no async fetch).
  const [completed, setCompleted] = useState(() => (course ? isCourseCompleted(course.id) : false));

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
    setCompleted(true);
  }

  const quizQuestions = course.format === "Quiz" ? getQuizForCategory(course.category) : undefined;

  return (
    <div
      className={`${inter.variable} ${plusJakartaSans.variable} flex min-h-screen flex-col bg-[#f9fafb] font-[family-name:var(--font-inter)]`}
    >
      <Navbar
        user={{ name: user.name }}
        notificationCount={0}
        navDropdowns={[buildCariKerjaLinkDropdown(), buildBelajarKursusLinkDropdown()]}
      />

      <main className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col px-4 pt-8 pb-12 sm:px-6 lg:px-[120px]">
        <div className="flex w-full flex-col gap-6">
          <Link
            href="/kursus"
            className="w-fit text-[13.5px] font-semibold text-[#0C7FF2] no-underline hover:text-[#0a6cd1]"
          >
            ← Kembali ke daftar kursus
          </Link>

          <div className="flex flex-col gap-2">
            <h1 className="font-[family-name:var(--font-plus-jakarta)] text-[26px] leading-tight font-extrabold text-[#12161c] sm:text-[30px]">
              {course.title}
            </h1>
            <p className="text-[14.5px] leading-relaxed text-[#667085]">{course.description}</p>
          </div>

          {/* Format-specific content — the Video card itself is sized to the
              video (no big black letterbox around a small player); Artikel/Quiz
              stay full-width to match the rest of the page. */}
          <div
            className={`overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white ${
              course.format === "Video" ? "mx-auto w-full max-w-[720px]" : ""
            }`}
          >
            {course.format === "Video" ? (
              <video controls poster={course.imageSrc} onEnded={markDone} className="block aspect-video w-full">
                <source src={course.videoSrc} type="video/mp4" />
              </video>
            ) : course.format === "Artikel" ? (
              <div className="flex flex-col gap-4">
                {(course.articleBody ?? []).map((paragraph, i) => (
                  <p key={i} className="text-[14.5px] leading-relaxed text-[#374151]">
                    {paragraph}
                  </p>
                ))}
              </div>
            ) : quizQuestions ? (
              <CourseQuiz questions={quizQuestions} onPass={markDone} />
            ) : (
              <p className="text-[14px] text-[#9ca3af]">Quiz belum tersedia untuk kategori ini.</p>
            )}

            {course.format === "Artikel" ? (
              <div className="flex items-center gap-3 border-t border-[#eef0f2] px-4 py-4 sm:px-6">
                <button
                  type="button"
                  onClick={markDone}
                  disabled={completed}
                  className="rounded-full bg-[#0C7FF2] px-5 py-2.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#0a6cd1] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {completed ? "Sudah Selesai ✓" : "Tandai Selesai"}
                </button>
              </div>
            ) : course.format === "Video" ? (
              <div className="flex items-center gap-2 border-t border-[#eef0f2] px-4 py-4 sm:px-6">
                <span className="text-[13px] font-medium text-[#12161c]">
                  {completed ? "Video selesai ditonton ✓" : "Tonton videonya sampai habis."}
                </span>
              </div>
            ) : null}
          </div>
        </div>
      </main>
    </div>
  );
}
