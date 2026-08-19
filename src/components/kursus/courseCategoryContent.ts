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
} from "@/components/layout/categoryIcons";
import type { CategoryBannerContent } from "@/components/layout/CategoryBanner";

/** Category the banner shows when no tab is selected in `CategoryFilterBar`. */
export const DEFAULT_COURSE_BANNER_CATEGORY = "Teknologi & Informasi";

/**
 * Title + icon are shared with `CategoryFilterBar`'s tabs — this is just the
 * per-category blurb for the shared `CategoryBanner` on `/kursus`. Mirrors
 * `lowongan/categoryContent.ts` structure but with course-flavored copy
 * ("Kursus di bidang X..." instead of "Pekerjaan di bidang X...").
 */
export const COURSE_CATEGORY_BANNER_CONTENT: Record<string, CategoryBannerContent> = {
  "Teknologi & Informasi": {
    description:
      "Kursus di bidang teknologi dan informasi mengajarkan keterampilan praktis untuk membangun dan mengelola sistem serta solusi digital, dari dasar pemrograman sampai tools yang dipakai sehari-hari di industri.",
    icon: TechIcon,
  },
  "Grafik & Desain": {
    description:
      "Kursus grafik & desain melatih kepekaan visual dan penguasaan tools desain, mulai dari identitas merek hingga prototipe antarmuka digital yang siap pakai.",
    icon: DesignIcon,
  },
  "Digital Marketing": {
    description:
      "Kursus digital marketing membekali strategi promosi lewat kanal digital seperti media sosial, mesin pencari, dan email, lengkap dengan cara membaca data performa kampanye.",
    icon: MarketingIcon,
  },
  "Vidio & Animasi": {
    description:
      "Kursus vidio & animasi mengasah kreativitas bercerita lewat gambar bergerak — mulai dari editing dasar, motion graphic, sampai animasi 2D/3D.",
    icon: VideoIcon,
  },
  "Karya Tulis": {
    description:
      "Kursus karya tulis mengajarkan cara menulis artikel, naskah, hingga konten pemasaran yang informatif, terstruktur, dan enak dibaca.",
    icon: WritingIcon,
  },
  "Musik & Audio": {
    description:
      "Kursus musik & audio membahas produksi, rekaman, hingga mixing suara untuk berbagai kebutuhan — dari lagu, podcast, sampai scoring video.",
    icon: AudioIcon,
  },
  Bisnis: {
    description:
      "Kursus bisnis membahas penyusunan strategi, model bisnis, dan operasional agar peserta siap membangun atau mengembangkan usaha sendiri.",
    icon: BusinessIcon,
  },
  "Desain Interior": {
    description:
      "Kursus desain interior mengajarkan cara merancang ruang yang fungsional sekaligus estetis, termasuk penguasaan tools populer seperti Autocad, SketchUp, dan Enscape.",
    icon: InteriorIcon,
  },
  "Layanan AI": {
    description:
      "Kursus layanan AI membahas cara memanfaatkan dan menguji model kecerdasan buatan, termasuk teknik menyusun prompt yang efektif untuk chatbot berbasis LLM.",
    icon: AiIcon,
  },
  "Analisa Data": {
    description:
      "Kursus analisa data mengajarkan cara mengolah data mentah menjadi insight yang mudah dipahami, lengkap dengan praktik tools analisis yang umum dipakai.",
    icon: DataIcon,
  },
  Sosial: {
    description:
      "Kursus sosial membahas cara membangun dan mengelola komunitas online, termasuk strategi menjaga engagement dan hubungan antar-pengguna tetap positif.",
    icon: SocialIcon,
  },
};
