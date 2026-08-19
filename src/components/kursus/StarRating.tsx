"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { StarIcon, StarEmptyIcon } from "@/components/home/homeIcons";

/** Clickable 1-5 star rating widget — hover previews the value, click commits it. */
export default function StarRating({
  value,
  onChange,
}: {
  value: number;
  onChange: (next: number) => void;
}) {
  const [hovered, setHovered] = useState<number | null>(null);
  const shown = hovered ?? value;

  return (
    <div className="flex items-center gap-1.5" role="radiogroup" aria-label="Beri rating kursus">
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = star <= shown;
        return (
          <motion.button
            key={star}
            type="button"
            role="radio"
            aria-checked={value === star}
            aria-label={`${star} bintang`}
            onClick={() => onChange(star)}
            onMouseEnter={() => setHovered(star)}
            onMouseLeave={() => setHovered(null)}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.85 }}
            animate={{ scale: filled ? 1.05 : 1 }}
            transition={{ type: "spring", bounce: 0.55, duration: 0.35 }}
            className="flex items-center justify-center leading-none"
          >
            {filled ? (
              <StarIcon className="h-5 w-5 text-[#2FBAEF]" />
            ) : (
              <StarEmptyIcon className="h-5 w-5 text-[#A6A6A6]" />
            )}
          </motion.button>
        );
      })}
    </div>
  );
}
