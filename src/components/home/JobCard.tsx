import { type MouseEvent } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ClockIcon, StarEmptyIcon, StarHalfIcon, StarIcon, WalletIcon } from "./homeIcons";

export type JobRecommendation = {
  title: string;
  description: string;
  salary?: string;
  schedule?: string;
  imageSrc?: string;
  rating?: string;
};

/** Entrance variant consumed by the stagger container in `HeroSection`. */
const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" as const } },
};

const springConfig = { stiffness: 250, damping: 20, mass: 0.5 };

/**
 * Single card inside the "Rekomendasi Karir Sesuai Profil" row. Tilts
 * toward the cursor (same technique as the hero illustration) on top of
 * the existing hover-lift, and eases back to flat on mouse-leave.
 */
export default function JobCard({ title, description, salary, schedule, imageSrc, rating }: JobRecommendation) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), springConfig);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), springConfig);

  function handleMouseMove(event: MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left) / rect.width - 0.5);
    y.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      variants={cardVariants}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ y: -6 }}
      style={{ rotateX, rotateY, transformPerspective: 700 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="flex flex-1 flex-col overflow-hidden rounded-lg border border-[#d1d5db] bg-white shadow-sm hover:shadow-lg"
    >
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

      <div className="flex flex-1 flex-col gap-1 p-4">
        <h3 className="text-[15px] font-bold text-[#12161c]">{title}</h3>
        <p className="text-[13px] text-[#667085]">{description}</p>

        <div className="mt-auto flex items-center gap-3 border-t border-[#eef0f2] pt-3 text-[12.5px] font-medium text-[#0C7FF2]">
          {rating ? (
            <span className="flex items-center gap-1.5" title={`${rating} Stars`}>
              <span className="flex items-center gap-0.5 text-[#f59e0b]">
                {Array.from({ length: 5 }).map((_, i) => {
                  const r = parseFloat(rating) || 0;
                  if (r >= i + 1) return <StarIcon key={i} className="h-4 w-4" />;
                  if (r >= i + 0.5) return <StarHalfIcon key={i} className="h-4 w-4" />;
                  return <StarEmptyIcon key={i} className="h-4 w-4" />;
                })}
              </span>
              <span className="font-semibold text-[#374151]">{rating}</span>
            </span>
          ) : (
            <>
              {salary && (
                <span className="flex items-center gap-1">
                  <WalletIcon className="h-3.5 w-3.5" />
                  {salary}
                </span>
              )}
              {schedule && (
                <span className="flex items-center gap-1">
                  <ClockIcon className="h-3.5 w-3.5" />
                  {schedule}
                </span>
              )}
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
}
