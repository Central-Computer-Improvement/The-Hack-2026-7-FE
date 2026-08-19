import { useState, type MouseEvent } from "react";
import Image from "next/image";
import {
  ArchiveFilledIcon,
  ArchiveOutlineIcon,
  ClockIcon,
  FeaturedIcon,
  StarEmptyIcon,
  StarHalfIcon,
  StarIcon,
  WalletIcon,
} from "./homeIcons";
import { isItemSaved, toggleSavedItem, type SavedKind } from "@/lib/savedItems";

export type JobRecommendation = {
  id?: string;
  title: string;
  description: string;
  salary?: string;
  schedule?: string;
  imageSrc?: string;
  rating?: string;
  /** Shows a small gradient droplet badge before the title, for select/hot listings. */
  featured?: boolean;
  /** Shows a "save to dashboard" toggle in the title row, so the listing doesn't get lost while browsing. */
  manageable?: boolean;
  /** Which saved-items bucket `id` belongs to — determines where the archive toggle persists. Defaults to "job". */
  kind?: SavedKind;
  /** Called with the new saved state whenever the archive toggle is used. */
  onManage?: (saved: boolean) => void;
};

/**
 * Single card inside a job grid — same look everywhere it's used (homepage
 * "Rekomendasi Karir Sesuai Profil", `/manajemen-lowongan`).
 * Static — no hover/entrance motion.
 */
export default function JobCard({
  id,
  title,
  description,
  salary,
  schedule,
  imageSrc,
  rating,
  featured,
  manageable,
  kind = "job",
  onManage,
}: JobRecommendation) {
  // Lazily seeded from localStorage — safe because pages that render
  // manageable cards (/manajemen-lowongan, /kursus, /dashboard) all gate
  // rendering behind an `isMounted` check, so this only ever runs client-side.
  const [saved, setSaved] = useState(() => (id ? isItemSaved(kind, id) : false));

  // Cards are sometimes wrapped in a Link (e.g. /kursus, which navigates to
  // a detail page on click) — stop the save toggle from also triggering that
  // navigation.
  function handleToggleSaved(event: MouseEvent) {
    event.preventDefault();
    event.stopPropagation();
    if (!id) return;
    const nextSaved = toggleSavedItem(kind, id);
    setSaved(nextSaved);
    onManage?.(nextSaved);
  }

  return (
    <div className="flex w-full flex-1 flex-col overflow-hidden rounded-lg border border-[#d1d5db] bg-white shadow-sm">
      <div className="p-1 pb-0">
        <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-[4px] bg-[#3CD8FF]/20">
          <Image
            src={imageSrc || "/images/desk-illustration.png"}
            alt={title}
            width={400}
            height={300}
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-1 px-3 py-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="flex items-center gap-1 text-[15px] font-bold text-[#12161c]">
            {featured ? <FeaturedIcon className="h-6 w-6 shrink-0" /> : null}
            <span className="line-clamp-1">{title}</span>
          </h3>
          {manageable ? (
            <button
              type="button"
              onClick={handleToggleSaved}
              aria-label={saved ? `Hapus ${title} dari dashboard` : `Simpan ${title} ke dashboard`}
              title={saved ? "Tersimpan di dashboard" : "Simpan ke dashboard"}
              className="flex h-7 w-7 shrink-0 items-center justify-center"
            >
              {saved ? <ArchiveFilledIcon className="h-4 w-4" /> : <ArchiveOutlineIcon className="h-4 w-4" />}
            </button>
          ) : null}
        </div>
        <p className="line-clamp-2 text-[13px] text-[#667085]">{description}</p>

        <div className="mt-auto flex items-center gap-4 overflow-x-auto border-t border-[#eef0f2] pt-3 text-[12.5px] font-medium text-[#0C7FF2] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {salary && (
            <span className="flex shrink-0 items-center gap-0.5 whitespace-nowrap">
              <WalletIcon className="h-3.5 w-3.5 shrink-0" />
              {salary}
            </span>
          )}
          {schedule && (
            <span className="flex shrink-0 items-center gap-0.5 whitespace-nowrap">
              <ClockIcon className="h-3.5 w-3.5 shrink-0" />
              {schedule}
            </span>
          )}
          {rating ? (
            <span className="flex shrink-0 items-center gap-0.5 whitespace-nowrap" title={`${rating} Stars`}>
              <span className="flex items-center gap-0.5 text-[#f59e0b]">
                <StarIcon className="h-4 w-4" />
              </span>
              <span className="font-semibold text-[#374151]">{rating}</span>
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );
}
