import { type MouseEvent } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import JobCard, { type JobRecommendation } from "./JobCard";

const DEFAULT_RECOMMENDATIONS: JobRecommendation[] = [
  {
    title: "Inazuma Corp",
    description: "Perusahaan Teknologi Terdepan",
    salary: "USD 3.500 / bln",
    schedule: "09:00 - 17:00",
    imageSrc: "/images/Inazuma Crop.jpg",
  },
  {
    title: "Hu Tao",
    description: "Direktur Wangsheng Funeral Parlor",
    salary: "USD 2.800 / bln",
    schedule: "24 Jam",
    imageSrc: "/images/HuTao.jpg",
  },
  {
    title: "Ruin Golem",
    description: "Benerin Ruin Guard",
    salary: "USD 5.000 / hr",
    schedule: "24 Jam",
    imageSrc: "/images/Ruin Golem.png",
  },
];

/** Stagger container for the job-card row. */
const cardRowVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
};

/** Per-card entrance variant — `JobCard` itself is a static (non-animated) component. */
const cardItemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" as const } },
};

const tiltSpringConfig = { stiffness: 250, damping: 20, mass: 0.5 };

/**
 * Wraps a static `JobCard` with entrance stagger + cursor-tilt/hover-lift —
 * animation lives here (homepage-only) rather than inside `JobCard` itself,
 * so `/manajemen-lowongan` (which renders `JobCard` directly) stays fully
 * static.
 */
function AnimatedJobCard({ item }: { item: JobRecommendation }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), tiltSpringConfig);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), tiltSpringConfig);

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
      variants={cardItemVariants}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ y: -6 }}
      style={{ rotateX, rotateY, transformPerspective: 700 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="flex flex-1"
    >
      <JobCard {...item} />
    </motion.div>
  );
}

/** The main hero card: headline + career recommendations, paired with a quote panel. */
export default function HeroSection({
  heading = "Cari, Lamar, Mulai Kerja",
  description = "Jelajahi peluang kerja yang sesuai dengan keahlianmu di sini!",
  recommendationsLabel = "Rekomendasi Karir Sesuai Profil",
  recommendations = DEFAULT_RECOMMENDATIONS,
  quote = "Kerja keras adalah kunci untuk mencapai impianmu.",
  quoteAttribution = "Anonim",
  className = "",
}: {
  heading?: string;
  description?: string;
  recommendationsLabel?: string;
  recommendations?: JobRecommendation[];
  quote?: string;
  quoteAttribution?: string;
  className?: string;
}) {
  return (
    <div className={`rounded-xl border border-[#d1d5db] bg-white ${className}`}>
      <div className="relative flex flex-col lg:flex-row">
        <div className="flex-1 p-6 sm:p-8">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="text-balance font-[family-name:var(--font-plus-jakarta)] text-[32px] leading-[1.15] font-extrabold text-[#0A66C2] sm:text-[40px]"
          >
            {heading}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
            className="mt-2 max-w-[600px] text-[18px] leading-[1.4] font-normal text-[#0C7FF2] sm:text-[22px]"
          >
            {description}
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
            className="mt-8 text-[14px] font-semibold text-[#12161c]"
          >
            {recommendationsLabel}
          </motion.h2>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={cardRowVariants}
            className="relative z-10 mt-3 flex flex-col gap-4 sm:flex-row lg:-mr-[60px] lg:-mb-[60px]"
          >
            {recommendations.map((item) => (
              <AnimatedJobCard key={item.title} item={item} />
            ))}
          </motion.div>
        </div>

        <div
          className="relative flex w-full flex-col gap-6 rounded-b-xl p-6 sm:p-8 lg:w-[380px] lg:shrink-0 lg:rounded-bl-none lg:rounded-r-xl"
          style={{ backgroundImage: "linear-gradient(160deg, #3CD8FF 0%, #2D9CFF 100%)" }}
        >
          {/* A background pattern could go here if available */}
          <motion.blockquote
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.15 }}
            className="relative z-10 text-balance font-[family-name:var(--font-plus-jakarta)] text-[22px] leading-[1.35] font-extrabold text-white sm:text-[26px]"
          >
            &ldquo;{quote}&rdquo; <cite className="text-white/70 not-italic">— {quoteAttribution}</cite>
          </motion.blockquote>

          {/* Decorative illustration only — hidden below lg since it just eats
              vertical space in the stacked mobile/tablet layout. */}
          <div className="relative mt-8 hidden flex-1 items-end justify-center lg:static lg:flex">
            <div className="lg:absolute lg:right-[-60px] lg:bottom-0 lg:w-[100%] lg:max-w-[350px]">
              <Image
                src="/images/orangsantai.png"
                alt="Orang Santai"
                width={1180}
                height={1180}
                className="h-auto w-full max-w-[280px] object-contain drop-shadow-xl lg:max-w-none"
                style={{
                  WebkitMaskImage: "linear-gradient(to bottom, black 85%, transparent 100%)",
                  maskImage: "linear-gradient(to bottom, black 85%, transparent 100%)",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
