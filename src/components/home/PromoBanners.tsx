import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRightIcon } from "./homeIcons";

export type PromoBanner = {
  text: string;
  ctaLabel: string;
  href: string;
};

const DEFAULT_BANNERS: [PromoBanner, PromoBanner] = [
  { text: "Baru lulus mau cari kerja?", ctaLabel: "Lamar Sekarang", href: "/manajemen-lowongan" },
  { text: "Atau mau ningkatin keahlian?", ctaLabel: "Tingkatkan Keahlian", href: "/kursus" },
];

const bannerVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" as const } },
};

/** The two CTA strips shown at the top of the homepage, above the hero card. */
export default function PromoBanners({
  banners = DEFAULT_BANNERS,
  className = "",
}: {
  banners?: [PromoBanner, PromoBanner];
  className?: string;
}) {
  const [primary, secondary] = banners;

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      transition={{ staggerChildren: 0.1 }}
      className={`flex flex-col gap-4 sm:flex-row ${className}`}
    >
      <motion.div
        variants={bannerVariants}
        whileHover={{ y: -3, boxShadow: "0 10px 24px -8px rgba(12,127,242,0.45)" }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
        className="flex flex-1 items-center justify-between gap-3 rounded-xl px-5 py-4 sm:px-6"
        style={{ backgroundImage: "linear-gradient(135deg, #3CD8FF 0%, #2D9CFF 100%)" }}
      >
        <p className="font-[family-name:var(--font-plus-jakarta)] text-[15px] font-extrabold text-white sm:text-base">
          {primary.text}
        </p>
        <Link
          href={primary.href}
          className="flex shrink-0 items-center gap-1 text-[13.5px] font-semibold whitespace-nowrap text-white underline decoration-white/50 underline-offset-2 transition-colors hover:decoration-white"
        >
          {primary.ctaLabel}
          <ArrowRightIcon className="h-3.5 w-3.5" />
        </Link>
      </motion.div>

      <motion.div
        variants={bannerVariants}
        whileHover={{ y: -3, boxShadow: "0 10px 24px -8px rgba(0,0,0,0.12)" }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
        className="flex flex-1 items-center justify-between gap-3 rounded-xl border border-[#d1d5db] bg-white px-5 py-4 sm:px-6"
      >
        <p className="font-[family-name:var(--font-plus-jakarta)] text-[15px] font-extrabold text-[#0C7FF2] sm:text-base">
          {secondary.text}
        </p>
        <Link
          href={secondary.href}
          className="flex shrink-0 items-center gap-1 text-[13.5px] font-semibold whitespace-nowrap text-[#0C7FF2] underline decoration-[#0C7FF2]/40 underline-offset-2 transition-colors hover:decoration-[#0C7FF2]"
        >
          {secondary.ctaLabel}
          <ArrowRightIcon className="h-3.5 w-3.5" />
        </Link>
      </motion.div>
    </motion.div>
  );
}
