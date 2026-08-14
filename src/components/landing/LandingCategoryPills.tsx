"use client";

import { useState, type ComponentType } from "react";
import {
  BusinessIcon,
  DesignIcon,
  InteriorIcon,
  MarketingIcon,
  TechIcon,
  VideoIcon,
  WritingIcon,
  AudioIcon,
} from "@/components/layout/categoryIcons";

type PillItem = {
  label: string;
  icon: ComponentType<{ className?: string }>;
};

const PILLS: PillItem[] = [
  { label: "Teknologi & Informasi", icon: TechIcon },
  { label: "Grafik & Desain", icon: DesignIcon },
  { label: "Digital Marketing", icon: MarketingIcon },
  { label: "Vidio & Animasi", icon: VideoIcon },
  { label: "Karya Tulis", icon: WritingIcon },
  { label: "Musik & Audio", icon: AudioIcon },
  { label: "Bisnis", icon: BusinessIcon },
  { label: "Desain Interior", icon: InteriorIcon },
];

/** Rounded category shortcuts shown inside the landing hero card (distinct styling from `CategoryFilterBar`'s square pills). */
export default function LandingCategoryPills({ defaultActive = PILLS[0].label }: { defaultActive?: string }) {
  const [active, setActive] = useState(defaultActive);

  return (
    <div className="flex flex-wrap gap-2">
      {PILLS.map(({ label, icon: Icon }) => {
        const isActive = label === active;
        return (
          <button
            key={label}
            type="button"
            onClick={() => setActive(label)}
            className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[12px] font-medium whitespace-nowrap transition-colors ${
              isActive
                ? "border-[#0C7FF2] bg-[#0C7FF2]/10 text-[#0C7FF2]"
                : "border-[#e5e7eb] text-[#9aa1a9] hover:border-[#0C7FF2] hover:text-[#0C7FF2]"
            }`}
          >
            <Icon className="h-3.5 w-3.5 shrink-0" />
            {label}
          </button>
        );
      })}
    </div>
  );
}
