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

export type { CategoryBannerContent };

/** Category the banner shows when no tab is selected in `CategoryFilterBar`. */
export const DEFAULT_BANNER_CATEGORY = "Teknologi & Informasi";

/** Title + icon are shared with `CategoryFilterBar`'s tabs — this is just the per-category blurb for the shared `CategoryBanner`. */
export const CATEGORY_BANNER_CONTENT: Record<string, CategoryBannerContent> = {
  "Teknologi & Informasi": {
    description:
      "[STC] Pekerjaan di bidang teknologi dan informasi mencakup berbagai peran yang krusial dalam mengembangkan dan mengelola sistem serta solusi digital. Dengan kemajuan teknologi yang pesat, profesional di bidang ini dituntut untuk terus belajar dan beradaptasi, sambil tetap menjaga suasana kerja yang kolaboratif dan menyenangkan.",
    icon: TechIcon,
  },
  "Grafik & Desain": {
    description:
      "Pekerjaan di bidang grafik & desain berfokus pada menciptakan visual yang menarik dan komunikatif, mulai dari identitas merek hingga materi promosi. Desainer dituntut punya kepekaan estetika tinggi sekaligus memahami kebutuhan klien agar karya yang dihasilkan tepat sasaran dan enak dipandang.",
    icon: DesignIcon,
  },
  "Digital Marketing": {
    description:
      "Digital marketing mencakup strategi promosi produk dan layanan lewat kanal digital seperti media sosial, mesin pencari, dan email. Profesional di bidang ini perlu jeli membaca data serta tren pasar untuk merancang kampanye yang efektif dan tepat sasaran.",
    icon: MarketingIcon,
  },
  "Vidio & Animasi": {
    description:
      "Bidang vidio & animasi menuntut kreativitas bercerita lewat gambar bergerak — mulai dari editing, motion graphic, hingga animasi 2D/3D. Kolaborasi erat dengan tim kreatif lain jadi kunci untuk menghasilkan konten yang memikat penonton.",
    icon: VideoIcon,
  },
  "Karya Tulis": {
    description:
      "Pekerjaan karya tulis meliputi penulisan artikel, naskah, hingga konten pemasaran yang informatif dan enak dibaca. Ketelitian riset dan kemampuan menyusun kalimat yang jelas jadi modal utama seorang penulis profesional.",
    icon: WritingIcon,
  },
  "Musik & Audio": {
    description:
      "Profesional musik & audio bertanggung jawab atas produksi, rekaman, hingga mixing suara untuk berbagai kebutuhan — dari lagu, podcast, sampai scoring video. Telinga yang terlatih dan penguasaan software audio jadi kunci di bidang ini.",
    icon: AudioIcon,
  },
  Bisnis: {
    description:
      "Bidang bisnis mencakup pengembangan strategi, kemitraan, dan operasional perusahaan agar terus bertumbuh. Kemampuan bernegosiasi, membaca peluang pasar, dan membangun relasi jadi keterampilan penting di sini.",
    icon: BusinessIcon,
  },
  "Desain Interior": {
    description:
      "Desain interior berfokus pada merancang ruang yang fungsional sekaligus estetis, mulai dari tata letak hingga pemilihan material. Kepekaan terhadap kebutuhan penghuni ruang jadi nilai tambah bagi seorang desainer interior.",
    icon: InteriorIcon,
  },
  "Layanan AI": {
    description:
      "Pekerjaan di layanan AI mencakup pengembangan, pelatihan, hingga pengujian model kecerdasan buatan agar bekerja optimal dan bertanggung jawab. Pemahaman data dan rasa ingin tahu terhadap teknologi baru jadi bekal penting di bidang ini.",
    icon: AiIcon,
  },
  "Analisa Data": {
    description:
      "Analisa data melibatkan pengolahan data mentah menjadi insight yang mudah dipahami untuk mendukung pengambilan keputusan bisnis. Kemampuan berpikir logis dan menguasai tools analisis jadi kunci di bidang ini.",
    icon: DataIcon,
  },
  Sosial: {
    description:
      "Pekerjaan di bidang sosial berfokus pada membangun dan mengelola komunitas serta hubungan antar-pengguna suatu produk atau organisasi. Kemampuan komunikasi dan empati tinggi sangat dibutuhkan untuk menjaga hubungan tetap positif.",
    icon: SocialIcon,
  },
};
