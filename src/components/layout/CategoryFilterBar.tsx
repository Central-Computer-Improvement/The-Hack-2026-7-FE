"use client";

import { useRef, useState, type ComponentType, type MouseEvent as ReactMouseEvent } from "react";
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

const DEFAULT_CATEGORIES: CategoryItem[] = [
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

/**
 * Horizontally-scrollable category filter row. This is intentionally
 * separate from `Navbar` — it's page-specific (job/course listing pages),
 * not something every page wants. Compose it directly under `<Navbar />`
 * where it's relevant:
 *
 *   <Navbar ... />
 *   <CategoryFilterBar onSelect={(category) => ...} />
 */
export default function CategoryFilterBar({
  categories = DEFAULT_CATEGORIES,
  defaultActive,
  onSelect,
  className = "",
}: {
  categories?: CategoryItem[];
  defaultActive?: string;
  onSelect?: (category: string) => void;
  className?: string;
}) {
  const [active, setActive] = useState<string | undefined>(defaultActive);
  const scrollRef = useRef<HTMLDivElement>(null);

  function handleSelect(label: string) {
    setActive(label);
    onSelect?.(label);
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
    <div className={`w-full border-b border-[#eef0f2] bg-white ${className}`}>
      <div className="mx-auto flex w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center border-r border-[#eef0f2] pr-3">
          <button
            type="button"
            onClick={() => scrollByStep(-1)}
            aria-label="Geser ke kiri"
            className="flex h-7 w-7 items-center justify-center rounded-full text-[#6b7280] transition-colors hover:bg-[#f3f4f6] hover:text-[#0C7FF2]"
          >
            <ChevronDownIcon className="h-4 w-4 rotate-90" />
          </button>
        </div>

        <div
          ref={scrollRef}
          role="tablist"
          aria-label="Filter kategori"
          onMouseDown={handleMouseDown}
          onMouseLeave={handleMouseLeave}
          onMouseUp={handleMouseUp}
          onMouseMove={handleMouseMove}
          className="flex flex-1 cursor-grab scroll-smooth items-center gap-1.5 overflow-x-auto px-6 py-2 active:cursor-grabbing sm:gap-2 sm:px-10 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {categories.map(({ label, icon: Icon }) => {
            const isActive = label === active;
            return (
              <button
                key={label}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelect(label)}
                className={`flex shrink-0 items-center gap-1 border px-2 py-1 text-[12px] font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? "border-[#0C7FF2] bg-[#0C7FF2] text-white"
                    : "border-[#d1d5db] text-[#9aa1a9] hover:border-[#0C7FF2] hover:text-[#0C7FF2]"
                }`}
              >
                <Icon className="h-3 w-3 shrink-0" />
                {label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-center border-l border-[#eef0f2] pl-3">
          <button
            type="button"
            onClick={() => scrollByStep(1)}
            aria-label="Geser ke kanan"
            className="flex h-7 w-7 items-center justify-center rounded-full text-[#6b7280] transition-colors hover:bg-[#f3f4f6] hover:text-[#0C7FF2]"
          >
            <ChevronDownIcon className="h-4 w-4 -rotate-90" />
          </button>
        </div>
      </div>
    </div>
  );
}
