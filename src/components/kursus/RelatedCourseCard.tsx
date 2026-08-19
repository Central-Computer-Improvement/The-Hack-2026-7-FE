"use client";

import { useState, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArchiveFilledIcon, ArchiveOutlineIcon, ClockIcon, StarIcon } from "@/components/home/homeIcons";
import { isItemSaved, toggleSavedItem } from "@/lib/savedItems";
import type { CourseListing } from "./coursesData";

/**
 * Compact horizontal card for "Kursus Yang Serupa" on `/kursus/[id]` —
 * thumbnail on the left, info on the right, landscape/rectangle shape.
 * Deliberately not the full `JobCard` used on the listing grids — that one's
 * tall vertical-stack shape doesn't fit a short recommendations list.
 */
export default function RelatedCourseCard({ course }: { course: CourseListing }) {
  const [saved, setSaved] = useState(() => isItemSaved("course", course.id));

  function handleToggleSaved(event: MouseEvent) {
    event.preventDefault();
    event.stopPropagation();
    setSaved(toggleSavedItem("course", course.id));
  }

  return (
    <Link
      href={`/kursus/${course.id}`}
      className="flex items-center gap-3 rounded-[8px] border border-[#E0E0E0] bg-white p-2 no-underline transition-transform hover:-translate-y-0.5"
    >
      <div className="relative h-[64px] w-[96px] shrink-0 overflow-hidden rounded-[6px] bg-[#3CD8FF]/20">
        <Image src={course.imageSrc} alt={course.title} fill sizes="96px" className="object-cover" />
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <div className="flex items-start justify-between gap-2">
          <p className="line-clamp-1 text-[14px] font-semibold text-[#12161c]">{course.title}</p>
          <button
            type="button"
            onClick={handleToggleSaved}
            aria-label={saved ? `Hapus ${course.title} dari dashboard` : `Simpan ${course.title} ke dashboard`}
            title={saved ? "Tersimpan di dashboard" : "Simpan ke dashboard"}
            className="flex h-5 w-5 shrink-0 items-center justify-center"
          >
            {saved ? <ArchiveFilledIcon className="h-3.5 w-3.5" /> : <ArchiveOutlineIcon className="h-3.5 w-3.5" />}
          </button>
        </div>
        <p className="line-clamp-1 text-[12px] text-[#667085]">{course.description}</p>
        <div className="flex items-center gap-3 text-[11px] font-medium text-[#0C7FF2]">
          <span className="flex items-center gap-0.5">
            <ClockIcon className="h-3 w-3 shrink-0" />
            {course.duration}
          </span>
          <span className="flex items-center gap-0.5">
            <StarIcon className="h-3 w-3 shrink-0 text-[#f59e0b]" />
            {course.rating}
          </span>
        </div>
      </div>
    </Link>
  );
}
