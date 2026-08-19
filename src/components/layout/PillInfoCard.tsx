import { motion } from "framer-motion";

/**
 * Small companion card next to `CategoryBanner` — a title plus a row of
 * pills. Shared by `/manajemen-lowongan` ("Gelar Terkait" / degrees) and
 * `/kursus` ("Format Tersedia" / course formats) so both get the exact same
 * look; pass in `title` + `items` rather than forking this per page.
 */
export default function PillInfoCard({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="flex w-full flex-col items-start gap-6 rounded-2xl border border-[#e0e0e0] bg-[#fafafa] px-6 py-[26px] sm:px-8 lg:h-[273px] lg:w-[296px]">
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
        className="font-[family-name:var(--font-plus-jakarta)] text-[24px] leading-[30px] font-semibold text-[#38bdf8]"
      >
        {title}
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }}
        className="flex flex-wrap items-start gap-2"
      >
        {items.map((item) => (
          <span
            key={item}
            className="flex items-center justify-center rounded-[10px] bg-[#2FBAEF] px-4 py-2 text-[14px] font-semibold text-white shadow-sm"
          >
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
