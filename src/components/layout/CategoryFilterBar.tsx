"use client";

import { useRef, useState, type ComponentType, type MouseEvent as ReactMouseEvent } from "react";
import { motion } from "framer-motion";
import {
  AiIcon,
  AudioIcon,
  BusinessIcon,
  DataIcon,
  DesignIcon,
  InteriorIcon,
  MarketingIcon,
  SocialIcon,
  TechIcon,
  VideoIcon,
  WritingIcon,
} from "./categoryIcons";
import { ChevronDownIcon } from "./icons";

export type CategoryItem = {
  label: string;
  icon: ComponentType<{ className?: string }>;
};

/** The full category list (also reused as-is by job-listing pages so their tabs/filters stay in sync with this one). */
export const DEFAULT_CATEGORIES: CategoryItem[] = [
  { label: "Teknologi & Informasi", icon: TechIcon },
  { label: "Grafik & Desain", icon: DesignIcon },
  { label: "Digital Marketing", icon: MarketingIcon },
  { label: "Vidio & Animasi", icon: VideoIcon },
  { label: "Karya Tulis", icon: WritingIcon },
  { label: "Musik & Audio", icon: AudioIcon },
  { label: "Bisnis", icon: BusinessIcon },
  { label: "Desain Interior", icon: InteriorIcon },
  { label: "Layanan AI", icon: AiIcon },
  { label: "Analisa Data", icon: DataIcon },
  { label: "Sosial", icon: SocialIcon },
];

const SCROLL_STEP = 220;

/** Stagger container for the category tabs — a quick cascade on first paint. */
const tabRowVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.035 } },
};
const tabItemVariants = {
  hidden: { opacity: 0, y: 6 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.28, ease: "easeOut" as const } },
};

/**
 * Horizontally-scrollable category filter row. This is intentionally
 * separate from `Navbar` — it's page-specific (job/course listing pages),
 * not something every page wants. Compose it directly under `<Navbar />`
 * where it's relevant:
 *
 *   <Navbar ... />
 *   <CategoryFilterBar onSelect={(category) => ...} />
 *
 * Uncontrolled by default (manages its own selection, seeded from
 * `defaultActive`) — pass `active` + `onSelect` together to drive the
 * selection from parent state instead (e.g. to wire it into a filter). In
 * both modes, clicking the already-active tab deselects it.
 */
export default function CategoryFilterBar({
  categories = DEFAULT_CATEGORIES,
  active,
  defaultActive,
  onSelect,
  className = "",
  sticky = false,
}: {
  categories?: CategoryItem[];
  /** Controlled selection — requires `onSelect`. Omit both to let the bar manage its own selection. */
  active?: string;
  defaultActive?: string;
  onSelect?: (category: string | undefined) => void;
  className?: string;
  /** Sticks the bar to the top of the viewport (just below a `sticky` Navbar) while scrolling. */
  sticky?: boolean;
}) {
  const isControlled = onSelect !== undefined;
  const [internalActive, setInternalActive] = useState<string | undefined>(defaultActive);
  const activeLabel = isControlled ? active : internalActive;
  const scrollRef = useRef<HTMLDivElement>(null);

  function handleSelect(label: string) {
    const next = label === activeLabel ? undefined : label;
    if (!isControlled) setInternalActive(next);
    onSelect?.(next);
  }

  function scrollByStep(direction: -1 | 1) {
    scrollRef.current?.scrollBy({ left: direction * SCROLL_STEP, behavior: "smooth" });
  }

  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeftValue = useRef(0);

  function handleMouseDown(event: ReactMouseEvent) {
    isDragging.current = true;
    startX.current = event.pageX - (scrollRef.current?.offsetLeft || 0);
    scrollLeftValue.current = scrollRef.current?.scrollLeft || 0;
    if (scrollRef.current) scrollRef.current.style.scrollBehavior = "auto";
  }
  function handleMouseLeave() {
    isDragging.current = false;
    if (scrollRef.current) scrollRef.current.style.scrollBehavior = "smooth";
  }
  function handleMouseUp() {
    isDragging.current = false;
    if (scrollRef.current) scrollRef.current.style.scrollBehavior = "smooth";
  }
  function handleMouseMove(event: ReactMouseEvent) {
    if (!isDragging.current || !scrollRef.current) return;
    event.preventDefault();
    const x = event.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX.current) * 2;
    scrollRef.current.scrollLeft = scrollLeftValue.current - walk;
  }

  return (
    <div
      className={`w-full border-t-[0.5px] border-b-[0.5px] border-[#e0e0e0] bg-[#fafafa] ${
        sticky ? "sticky top-20 z-30" : ""
      } ${className}`}
    >
      <div className="relative mx-auto flex h-full w-full max-w-[1440px] items-center px-4 sm:px-8 lg:px-16">
        <div className="flex items-center justify-center border-r border-[#eef0f2] pr-1.5">
          <button
            type="button"
            onClick={() => scrollByStep(-1)}
            aria-label="Geser ke kiri"
            className="flex h-3.5 w-3.5 items-center justify-center rounded-full text-[#6b7280] transition-colors hover:bg-[#f3f4f6] hover:text-[#0C7FF2]"
          >
            <ChevronDownIcon className="h-2 w-2 rotate-90" />
          </button>
        </div>

        <motion.div
          ref={scrollRef}
          role="tablist"
          aria-label="Filter kategori"
          initial="hidden"
          animate="visible"
          variants={tabRowVariants}
          onMouseDown={handleMouseDown}
          onMouseLeave={handleMouseLeave}
          onMouseUp={handleMouseUp}
          onMouseMove={handleMouseMove}
          className="flex flex-1 cursor-grab scroll-smooth items-center gap-2.5 overflow-x-auto px-2.5 py-0.5 leading-none active:cursor-grabbing sm:gap-3 sm:px-5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {categories.map(({ label, icon: Icon }) => {
            const isActive = label === activeLabel;
            return (
              <motion.button
                key={label}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelect(label)}
                variants={tabItemVariants}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.95 }}
                className="group relative flex shrink-0 items-center gap-1.5 px-2 py-1.5 text-[13px] leading-4 whitespace-nowrap"
              >
                <Icon
                  className={`h-4 w-4 shrink-0 transition-colors duration-300 ${
                    isActive ? "text-[#0C7FF2]" : "text-[#a6a6a6] group-hover:text-[#0C7FF2]"
                  }`}
                />
                <span
                  className={`transition-colors duration-300 ${
                    isActive
                      ? "bg-gradient-to-r from-[#0C7FF2] to-[#3CD8FF] bg-clip-text font-medium text-transparent"
                      : "font-normal text-[#a6a6a6] group-hover:text-[#0C7FF2]"
                  }`}
                >
                  {label}
                </span>
                {isActive ? (
                  <motion.span
                    layoutId="category-underline"
                    className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-[#0C7FF2] to-[#3CD8FF]"
                    transition={{ type: "spring", stiffness: 500, damping: 40 }}
                  />
                ) : null}
              </motion.button>
            );
          })}
        </motion.div>

        <div className="flex items-center justify-center border-l border-[#eef0f2] pl-1.5">
          <button
            type="button"
            onClick={() => scrollByStep(1)}
            aria-label="Geser ke kanan"
            className="flex h-3.5 w-3.5 items-center justify-center rounded-full text-[#6b7280] transition-colors hover:bg-[#f3f4f6] hover:text-[#0C7FF2]"
          >
            <ChevronDownIcon className="h-2 w-2 -rotate-90" />
          </button>
        </div>
      </div>
    </div>
  );
}
