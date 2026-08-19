"use client";

import { useEffect, useState, type ComponentType } from "react";
import { motion } from "framer-motion";

export type CategoryBannerContent = {
  description: string;
  icon: ComponentType<{ className?: string }>;
};

/** Reveals `text` one character at a time whenever it changes — used for the title. */
function useTypewriter(text: string, speedMs = 32) {
  const [shown, setShown] = useState("");
  // Reset synchronously during render when `text` changes (React's
  // "adjust state while rendering" pattern) instead of in the effect below,
  // so the effect body only ever schedules the interval, never a setState.
  const [renderedFor, setRenderedFor] = useState(text);
  if (text !== renderedFor) {
    setRenderedFor(text);
    setShown("");
  }

  useEffect(() => {
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setShown(text.slice(0, i));
      if (i >= text.length) clearInterval(id);
    }, speedMs);
    return () => clearInterval(id);
  }, [text, speedMs]);

  return shown;
}

/**
 * Sticky-category-tab-aware banner: title types out, description/watermark
 * icon cross-fade when `category` changes. Shared by `/manajemen-lowongan`
 * (job categories, see `lowongan/categoryContent.ts`) and `/kursus` (course
 * categories, see `kursus/courseCategoryContent.ts`) — same look, different
 * copy, so pass in `content` + `defaultCategory` rather than forking this
 * component per page.
 */
export default function CategoryBanner({
  category,
  content,
  defaultCategory,
}: {
  category?: string;
  content: Record<string, CategoryBannerContent>;
  defaultCategory: string;
}) {
  const activeCategory = category ?? defaultCategory;
  const entry = content[activeCategory] ?? content[defaultCategory];
  const Icon = entry.icon;
  const typedTitle = useTypewriter(activeCategory);

  return (
    <div
      className="relative flex flex-col justify-center overflow-hidden rounded-2xl px-6 py-[26px] sm:px-8 lg:h-[273px] lg:px-8"
      style={{
        backgroundImage: "linear-gradient(95.4deg, #3CD7FE 0%, #2FBAEF 53.48%, #0C79E6 100%)",
        boxShadow:
          "-83px 0px 33px rgba(193, 239, 251, 0.01), -47px 0px 28px rgba(193, 239, 251, 0.05), -21px 0px 21px rgba(193, 239, 251, 0.09), -5px 0px 11px rgba(193, 239, 251, 0.1)",
      }}
    >
      {/* Decorative watermark — swaps to match the selected category. Keyed
          remount (rather than AnimatePresence's exit-then-enter) so it can't
          get stuck mid-transition when the sibling typewriter title
          re-renders this component repeatedly while it's animating. */}
      <motion.div
        key={activeCategory}
        initial={{ opacity: 0, scale: 0.85, rotate: -20 }}
        animate={{ opacity: 0.16, scale: 1, rotate: -12 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="pointer-events-none absolute -right-8 -bottom-12 text-white"
      >
        <Icon className="h-[220px] w-[220px]" />
      </motion.div>

      <div className="relative z-10 flex flex-col gap-3">
        <h1 className="font-[family-name:var(--font-plus-jakarta)] text-[24px] leading-[30px] font-extrabold text-[#FAFAFA]">
          {typedTitle}
          <span className="ml-0.5 inline-block w-[2px] animate-pulse bg-[#FAFAFA] align-middle" style={{ height: "1em" }} />
        </h1>

        <motion.p
          key={activeCategory}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="max-w-[824px] text-[20px] leading-[25px] font-medium text-[#FAFAFA]"
        >
          {entry.description}
        </motion.p>
      </div>
    </div>
  );
}
