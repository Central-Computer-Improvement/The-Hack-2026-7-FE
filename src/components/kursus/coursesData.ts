/**
 * Types, filter option lists and Navbar/category helpers for the /kursus
 * pages.
 *
 * The catalogue itself comes from the backend (`GET /courses`, see
 * `lib/api/courses.ts`). This file used to also hold a hardcoded
 * COURSE_LISTINGS array that stood in for that endpoint.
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
  /** Video lesson source — a YouTube link or a direct video file URL. */
  videoSrc?: string;
};

export const ALL_CATEGORY = "Semua Kategori";
export const ALL_FORMAT = "Semua Format";
export const ALL_DURATION = "Semua Durasi";

/** Same 11 categories as the sticky `CategoryFilterBar` tabs (`DEFAULT_CATEGORIES`) — kept as one list so both stay in sync. */
export const CATEGORY_OPTIONS = [ALL_CATEGORY, ...DEFAULT_CATEGORIES.map((c) => c.label)];

export const FORMAT_OPTIONS = [ALL_FORMAT, "Video", "Quiz"];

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


// --- Detail-page metadata ------------------------------------------------
// Extra context shown on /kursus/[id] — skill level, related careers, the
// software used — that the backend's `courses` table has no columns for.
// Keyed by title rather than id, because ids are database-assigned now and
// would drift between environments.

export type CourseMeta = {
  authorName: string;
  skillLevel: string;
  relatedCareers: string[];
  software: string[];
};

const DEFAULT_COURSE_META: CourseMeta = {
  authorName: "Tim GraduMate",
  skillLevel: "Pemula",
  relatedCareers: [],
  software: [],
};

const COURSE_META: Record<string, Omit<CourseMeta, "authorName">> = {
  "Belajar JavaScript dari Nol": {
    skillLevel: "Pemula",
    relatedCareers: ["Frontend Developer", "Backend Engineer"],
    software: ["VS Code", "Node.js"],
  },
  "Dasar-Dasar Python untuk Data": {
    skillLevel: "Pemula",
    relatedCareers: ["Data Analyst", "Data Scientist"],
    software: ["Python", "Jupyter Notebook"],
  },
  "Desain UI/UX dengan Figma": {
    skillLevel: "Pemula",
    relatedCareers: ["UI/UX Designer", "Product Designer"],
    software: ["Figma"],
  },
  "Strategi SEO untuk Pemula": {
    skillLevel: "Pemula",
    relatedCareers: ["SEO Specialist", "Content Writer"],
    software: ["Google Search Console", "Google Keyword Planner"],
  },
  "Editing Video dengan Premiere Pro": {
    skillLevel: "Pemula",
    relatedCareers: ["Video Editor", "Motion Graphic Designer"],
    software: ["Adobe Premiere Pro"],
  },
  "Menulis Artikel SEO yang Menjual": {
    skillLevel: "Pemula",
    relatedCareers: ["Content Writer", "Copywriter"],
    software: ["Google Docs"],
  },
  "Dasar Mixing Audio untuk Podcast": {
    skillLevel: "Pemula",
    relatedCareers: ["Podcast Producer"],
    software: ["Audacity", "Adobe Audition"],
  },
  "Membangun Rencana Bisnis dari Nol": {
    skillLevel: "Menengah",
    relatedCareers: ["Business Development Associate"],
    software: ["Microsoft Excel", "Canva"],
  },
  "SketchUp untuk Desain Interior": {
    skillLevel: "Pemula",
    relatedCareers: ["Interior Design Assistant"],
    software: ["SketchUp"],
  },
  "Mengelola Komunitas Online": {
    skillLevel: "Pemula",
    relatedCareers: ["Community Manager"],
    software: ["Discord", "Notion"],
  },
  "Prompt Engineering untuk Pemula": {
    skillLevel: "Pemula",
    relatedCareers: ["AI Prompt Engineer"],
    software: ["ChatGPT"],
  },
  "Analisis Data dengan Excel": {
    skillLevel: "Pemula",
    relatedCareers: ["Data Analyst", "Business Intelligence Analyst"],
    software: ["Microsoft Excel"],
  },
};

export function getCourseMeta(courseTitle: string): CourseMeta {
  const meta = COURSE_META[courseTitle];
  return meta ? { ...DEFAULT_COURSE_META, ...meta } : DEFAULT_COURSE_META;
}

/** Same-category courses first, then anything else, excluding `course` itself. */
export function getRelatedCourses(course: CourseListing, all: CourseListing[], limit = 2): CourseListing[] {
  const others = all.filter((c) => c.id !== course.id);
  const sameCategory = others.filter((c) => c.category === course.category);
  const rest = others.filter((c) => c.category !== course.category);
  return [...sameCategory, ...rest].slice(0, limit);
}
