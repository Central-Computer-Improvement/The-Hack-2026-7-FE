/**
 * Dummy course-listing data + filter option lists for the `/kursus` page.
 * Mirrors `src/components/lowongan/jobsData.ts` so the two "Cari Kerja" /
 * "Belajar Kursus" systems behave identically. Photos are royalty-free
 * placeholders from Lorem Picsum (picsum.photos) — swap for real course
 * thumbnails once the backend is wired up.
 */

import { DEFAULT_CATEGORIES } from "@/components/layout/CategoryFilterBar";
import type { NavDropdownConfig } from "@/components/layout/Navbar";

export type CourseFormat = "Video" | "Quiz";

export type CourseListing = {
  id: string;
  title: string;
  description: string;
  duration: string;
  rating: string;
  imageSrc: string;
  category: string;
  format: CourseFormat;
  /** Video-format only — a real playable source (public-domain sample; swap for real lesson footage once the backend is wired up). */
  videoSrc?: string;
};

export const ALL_CATEGORY = "Semua Kategori";
export const ALL_FORMAT = "Semua Format";
export const ALL_DURATION = "Semua Durasi";

/** Same 11 categories as the sticky `CategoryFilterBar` tabs (`DEFAULT_CATEGORIES`) — kept as one list so both stay in sync. */
export const CATEGORY_OPTIONS = [ALL_CATEGORY, ...DEFAULT_CATEGORIES.map((c) => c.label)];

export const FORMAT_OPTIONS = [ALL_FORMAT, "Video", "Quiz"];

/**
 * Public-domain sample footage (Big Buck Bunny, Blender Foundation) standing
 * in for real lesson video on every Video-format course.
 *
 * Self-hosted from `public/` on purpose: this used to point at
 * test-videos.co.uk, which meant every video lesson broke if that third-party
 * host was down, rate-limited, or blocked hotlinking — not something to risk
 * during a demo. Swap for real lesson footage once a courses backend exists.
 */
const SAMPLE_VIDEO_SRC = "/videos/sample-course.mp4";

export const DURATION_OPTIONS = [ALL_DURATION, "< 10 Menit", "10 - 15 Menit", "15 - 30 Menit", "30 - 60 Menit"];

export type CourseFilters = {
  /**
   * One shared value for all three category pickers on the page — the
   * Navbar's "Belajar Kursus" dropdown, the sticky `CategoryFilterBar` tabs,
   * and the filter bar's "Kategori:" pill. Picking a category from any of
   * them updates this and the other two follow. `ALL_CATEGORY` means "no
   * category selected".
   */
  category: string;
  format: string;
  duration: string;
  search: string;
  /** From the Navbar's search box — independent of `search` (the filter bar's "Cari Judul"), both apply together. */
  navSearch: string;
};

export const DEFAULT_FILTERS: CourseFilters = {
  category: ALL_CATEGORY,
  format: ALL_FORMAT,
  duration: ALL_DURATION,
  search: "",
  navSearch: "",
};

/** Category tabs for the sticky `CategoryFilterBar` on `/kursus` — the same list/icons as everywhere else `CategoryFilterBar` shows up. */
export const COURSE_CATEGORY_TABS = DEFAULT_CATEGORIES;

/**
 * Builds the Navbar's "Belajar Kursus" dropdown from the same category list
 * as `CategoryFilterBar`, so picking one there sets `category` exactly like
 * clicking the matching tab would — same underline, same `KursusGrid` filter.
 * Mirrors `buildCariKerjaDropdown` in `lowongan/jobsData.ts`.
 */
export function buildBelajarKursusDropdown(onSelectCategory: (category: string) => void): NavDropdownConfig {
  return {
    label: "Belajar Kursus",
    items: COURSE_CATEGORY_TABS.map((category) => ({
      label: category.label,
      onClick: () => onSelectCategory(category.label),
    })),
  };
}

/**
 * Cross-page variant of `buildBelajarKursusDropdown` — for the Navbar on
 * pages other than `/kursus` (e.g. `/manajemen-lowongan`), where picking a
 * category needs to navigate there (with `?category=` set) rather than
 * update local state nothing on the current page is reading.
 */
export function buildBelajarKursusLinkDropdown(): NavDropdownConfig {
  return {
    label: "Belajar Kursus",
    items: COURSE_CATEGORY_TABS.map((category) => ({
      label: category.label,
      href: `/kursus?category=${encodeURIComponent(category.label)}`,
    })),
  };
}

export function getCourseById(id: string): CourseListing | undefined {
  return COURSE_LISTINGS.find((course) => course.id === id);
}

export const COURSE_LISTINGS: CourseListing[] = [
  {
    id: "javascript-dari-nol",
    title: "Belajar JavaScript dari Nol",
    description: "Dasar-dasar JavaScript modern, dari variabel sampai async/await, dengan latihan praktik langsung.",
    duration: "30 - 60 Menit",
    rating: "4.8/5",
    imageSrc: "https://picsum.photos/seed/javascript-course/600/450",
    category: "Teknologi & Informasi",
    format: "Video",
    videoSrc: SAMPLE_VIDEO_SRC,
  },
  {
    id: "python-data",
    title: "Dasar-Dasar Python untuk Data",
    description: "Pengantar Python untuk pemrosesan data — variabel, list, dan library dasar seperti pandas.",
    duration: "15 - 30 Menit",
    rating: "4.7/5",
    imageSrc: "https://picsum.photos/seed/python-course/600/450",
    category: "Teknologi & Informasi",
    format: "Video",
    videoSrc: SAMPLE_VIDEO_SRC,
  },
  {
    id: "figma-uiux",
    title: "Desain UI/UX dengan Figma",
    description: "Merancang wireframe hingga prototipe interaktif menggunakan Figma, cocok untuk pemula.",
    duration: "30 - 60 Menit",
    rating: "4.9/5",
    imageSrc: "https://picsum.photos/seed/figma-course/600/450",
    category: "Grafik & Desain",
    format: "Video",
    videoSrc: SAMPLE_VIDEO_SRC,
  },
  {
    id: "seo-pemula",
    title: "Strategi SEO untuk Pemula",
    description: "Cara riset kata kunci, optimasi on-page, dan membaca laporan performa website.",
    duration: "10 - 15 Menit",
    rating: "4.6/5",
    imageSrc: "https://picsum.photos/seed/seo-course/600/450",
    category: "Digital Marketing",
    format: "Video",
    videoSrc: SAMPLE_VIDEO_SRC,
  },
  {
    id: "premiere-editing",
    title: "Editing Video dengan Premiere Pro",
    description: "Teknik potong, transisi, dan color grading dasar untuk konten YouTube dan media sosial.",
    duration: "30 - 60 Menit",
    rating: "4.8/5",
    imageSrc: "https://picsum.photos/seed/premiere-course/600/450",
    category: "Vidio & Animasi",
    format: "Video",
    videoSrc: SAMPLE_VIDEO_SRC,
  },
  {
    id: "artikel-seo-menjual",
    title: "Menulis Artikel SEO yang Menjual",
    description: "Struktur artikel yang ramah mesin pencari sekaligus enak dibaca dan persuasif.",
    duration: "10 - 15 Menit",
    rating: "4.5/5",
    imageSrc: "https://picsum.photos/seed/artikel-course/600/450",
    category: "Karya Tulis",
    format: "Video",
    videoSrc: SAMPLE_VIDEO_SRC,
  },
  {
    id: "mixing-audio-podcast",
    title: "Dasar Mixing Audio untuk Podcast",
    description: "Level audio, noise reduction, dan mastering ringan untuk podcast yang enak didengar.",
    duration: "15 - 30 Menit",
    rating: "4.7/5",
    imageSrc: "https://picsum.photos/seed/audio-course/600/450",
    category: "Musik & Audio",
    format: "Video",
    videoSrc: SAMPLE_VIDEO_SRC,
  },
  {
    id: "rencana-bisnis",
    title: "Membangun Rencana Bisnis dari Nol",
    description: "Menyusun model bisnis, proyeksi keuangan sederhana, dan pitch deck untuk investor.",
    duration: "30 - 60 Menit",
    rating: "4.6/5",
    imageSrc: "https://picsum.photos/seed/bisnis-course/600/450",
    category: "Bisnis",
    format: "Video",
    videoSrc: SAMPLE_VIDEO_SRC,
  },
  {
    id: "autocad-pemula",
    title: "Autocad Pemula",
    description: "Kursus Autocad untuk pemula yang mudah dipahami dan bisa langsung praktik.",
    duration: "10 - 15 Menit",
    rating: "4.9/5",
    imageSrc: "https://picsum.photos/seed/autocad-course/600/450",
    category: "Desain Interior",
    format: "Video",
    videoSrc: SAMPLE_VIDEO_SRC,
  },
  {
    id: "sketchup-pemula",
    title: "SketchUp Pemula",
    description: "Belajar membuat model 3D dengan SketchUp untuk pemula, dari nol sampai render sederhana.",
    duration: "10 - 15 Menit",
    rating: "4.8/5",
    imageSrc: "https://picsum.photos/seed/sketchup-course/600/450",
    category: "Desain Interior",
    format: "Video",
    videoSrc: SAMPLE_VIDEO_SRC,
  },
  {
    id: "enscape-rendering",
    title: "Belajar Rendering Enscape",
    description: "Cara menggunakan Enscape untuk menghasilkan rendering interior yang realistis dan cepat.",
    duration: "15 - 30 Menit",
    rating: "4.8/5",
    imageSrc: "https://picsum.photos/seed/enscape-course/600/450",
    category: "Desain Interior",
    format: "Video",
    videoSrc: SAMPLE_VIDEO_SRC,
  },
  {
    id: "prompt-engineering",
    title: "Prompt Engineering untuk Pemula",
    description: "Menyusun prompt yang efektif untuk chatbot berbasis LLM dan mengevaluasi hasilnya.",
    duration: "15 - 30 Menit",
    rating: "4.7/5",
    imageSrc: "https://picsum.photos/seed/prompt-course/600/450",
    category: "Layanan AI",
    format: "Quiz",
  },
  {
    id: "excel-data-analysis",
    title: "Analisis Data dengan Excel",
    description: "Pivot table, formula lanjutan, dan visualisasi data untuk laporan bisnis sehari-hari.",
    duration: "30 - 60 Menit",
    rating: "4.6/5",
    imageSrc: "https://picsum.photos/seed/excel-course/600/450",
    category: "Analisa Data",
    format: "Quiz",
  },
  {
    id: "komunitas-online",
    title: "Mengelola Komunitas Online",
    description: "Strategi menjaga engagement, moderasi, dan event untuk komunitas online yang sehat.",
    duration: "10 - 15 Menit",
    rating: "4.5/5",
    imageSrc: "https://picsum.photos/seed/komunitas-course/600/450",
    category: "Sosial",
    format: "Video",
    videoSrc: SAMPLE_VIDEO_SRC,
  },
];

// --- Detail-page metadata ------------------------------------------------
// Extra info shown on /kursus/[id] (skill level, related careers, software,
// author/date) that doesn't belong on the listing cards themselves. Kept as
// a separate id-keyed lookup rather than more CourseListing fields so the
// listing data above stays focused on what the cards actually render.

export type CourseMeta = {
  authorName: string;
  /** ISO date string. */
  createdAt: string;
  skillLevel: string;
  relatedCareers: string[];
  software: string[];
};

const DEFAULT_COURSE_META: CourseMeta = {
  authorName: "Tim GraduMate",
  createdAt: "2026-07-01",
  skillLevel: "Pemula",
  relatedCareers: [],
  software: [],
};

const COURSE_META: Record<string, CourseMeta> = {
  "javascript-dari-nol": {
    authorName: "Tim GraduMate",
    createdAt: "2026-06-02",
    skillLevel: "Pemula",
    relatedCareers: ["Frontend Developer", "Backend Engineer"],
    software: ["VS Code", "Node.js"],
  },
  "python-data": {
    authorName: "Tim GraduMate",
    createdAt: "2026-06-10",
    skillLevel: "Pemula",
    relatedCareers: ["Data Analyst", "Data Scientist Intern"],
    software: ["Python", "Jupyter Notebook"],
  },
  "figma-uiux": {
    authorName: "Tim GraduMate",
    createdAt: "2026-06-18",
    skillLevel: "Pemula",
    relatedCareers: ["UI/UX Designer", "Product Designer"],
    software: ["Figma"],
  },
  "seo-pemula": {
    authorName: "Tim GraduMate",
    createdAt: "2026-06-25",
    skillLevel: "Pemula",
    relatedCareers: ["SEO Specialist", "Content Writer"],
    software: ["Google Search Console", "Google Keyword Planner"],
  },
  "premiere-editing": {
    authorName: "Tim GraduMate",
    createdAt: "2026-07-01",
    skillLevel: "Pemula",
    relatedCareers: ["Video Editor", "Motion Graphic Designer"],
    software: ["Adobe Premiere Pro"],
  },
  "artikel-seo-menjual": {
    authorName: "Tim GraduMate",
    createdAt: "2026-07-05",
    skillLevel: "Pemula",
    relatedCareers: ["Content Writer", "Copywriter"],
    software: ["Google Docs"],
  },
  "mixing-audio-podcast": {
    authorName: "Tim GraduMate",
    createdAt: "2026-07-09",
    skillLevel: "Pemula",
    relatedCareers: ["Podcast Producer"],
    software: ["Audacity", "Adobe Audition"],
  },
  "rencana-bisnis": {
    authorName: "Tim GraduMate",
    createdAt: "2026-07-14",
    skillLevel: "Menengah",
    relatedCareers: ["Business Development Associate"],
    software: ["Microsoft Excel", "Canva"],
  },
  "autocad-pemula": {
    authorName: "Tim GraduMate",
    createdAt: "2026-07-17",
    skillLevel: "Pemula",
    relatedCareers: ["Interior Design Assistant"],
    software: ["3D Blender"],
  },
  "sketchup-pemula": {
    authorName: "Tim GraduMate",
    createdAt: "2026-07-20",
    skillLevel: "Pemula",
    relatedCareers: ["Interior Design Assistant"],
    software: ["SketchUp"],
  },
  "enscape-rendering": {
    authorName: "Tim GraduMate",
    createdAt: "2026-07-24",
    skillLevel: "Menengah",
    relatedCareers: ["Interior Design Assistant"],
    software: ["Enscape", "SketchUp"],
  },
  "prompt-engineering": {
    authorName: "Tim GraduMate",
    createdAt: "2026-07-28",
    skillLevel: "Pemula",
    relatedCareers: ["AI Prompt Engineer"],
    software: ["ChatGPT"],
  },
  "excel-data-analysis": {
    authorName: "Tim GraduMate",
    createdAt: "2026-08-01",
    skillLevel: "Pemula",
    relatedCareers: ["Data Analyst", "Business Intelligence Analyst"],
    software: ["Microsoft Excel"],
  },
  "komunitas-online": {
    authorName: "Tim GraduMate",
    createdAt: "2026-08-05",
    skillLevel: "Pemula",
    relatedCareers: ["Community Manager"],
    software: ["Discord", "Notion"],
  },
};

export function getCourseMeta(courseId: string): CourseMeta {
  return COURSE_META[courseId] ?? DEFAULT_COURSE_META;
}

/** Same-category courses first, then anything else, excluding `course` itself. */
export function getRelatedCourses(course: CourseListing, limit = 2): CourseListing[] {
  const sameCategory = COURSE_LISTINGS.filter((c) => c.id !== course.id && c.category === course.category);
  const rest = COURSE_LISTINGS.filter((c) => c.id !== course.id && c.category !== course.category);
  return [...sameCategory, ...rest].slice(0, limit);
}
