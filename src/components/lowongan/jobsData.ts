/**
 * Filter option lists and helpers for the job-listing pages.
 *
 * The listings themselves come from the backend (`GET /job-postings`, see
 * `lib/api/jobPostings.ts`). This file used to also hold a hardcoded
 * JOB_LISTINGS array that stood in for that endpoint.
 */

import { DEFAULT_CATEGORIES } from "@/components/layout/CategoryFilterBar";
import type { NavDropdownConfig } from "@/components/layout/Navbar";
import { EMPLOYMENT_TYPE_LABEL, type EmploymentType } from "@/types/application";

export const ALL_CATEGORY = "Semua Kategori";
export const ALL_DURATION = "Semua Tipe";
export const ALL_LOCATION = "Semua Lokasi";

/** Same 11 categories as the sticky `CategoryFilterBar` tabs (`DEFAULT_CATEGORIES`) — kept as one list so both stay in sync. */
export const CATEGORY_OPTIONS = [ALL_CATEGORY, ...DEFAULT_CATEGORIES.map((c) => c.label)];

/**
 * Backend `employment_type` enum, shown with Indonesian labels. These are the
 * only four values `job_postings.employment_type` accepts — the old list also
 * offered "Proyek (freelance)", which the backend would have rejected.
 */
export const DURATION_OPTIONS = [ALL_DURATION, ...Object.values(EMPLOYMENT_TYPE_LABEL)];

/** Maps a picked label back to the enum value the API expects. */
export function toEmploymentType(label: string): EmploymentType | undefined {
  const entry = Object.entries(EMPLOYMENT_TYPE_LABEL).find(([, value]) => value === label);
  return entry?.[0] as EmploymentType | undefined;
}

export const LOCATION_OPTIONS = [ALL_LOCATION, "Bandung", "Jakarta", "Surabaya", "Yogyakarta", "Remote"];

export type JobFilters = {
  /**
   * One shared value for all three category pickers on the page — the
   * Navbar's "Cari Kerja" dropdown, the sticky `CategoryFilterBar` tabs, and
   * the filter bar's "Kategori:" pill. Picking a category from any of them
   * updates this and the other two follow (tab underline moves, pill
   * appears/updates). `ALL_CATEGORY` means "no category selected".
   *
   * Applied client-side as a text match over title/description: `job_postings`
   * has no category column, so this can't be a server-side filter yet.
   */
  category: string;
  /** Backend `employment_type`, labelled "Tipe" in the UI. */
  duration: string;
  location: string;
  search: string;
  /** From the Navbar's search box — independent of `search` (the filter bar's "Cari Judul"), both apply together. */
  navSearch: string;
};

export const DEFAULT_FILTERS: JobFilters = {
  category: ALL_CATEGORY,
  duration: ALL_DURATION,
  location: ALL_LOCATION,
  search: "",
  navSearch: "",
};

/** Category tabs for the sticky `CategoryFilterBar` on job-listing pages — the same list/icons as everywhere else `CategoryFilterBar` shows up (e.g. the homepage). */
export const JOB_CATEGORY_TABS = DEFAULT_CATEGORIES;

/**
 * Builds the Navbar's "Cari Kerja" dropdown from the same category list as
 * `CategoryFilterBar`, so picking one there sets `category` exactly like
 * clicking the matching tab would — same underline, same `JobGrid` filter.
 * For use on `/manajemen-lowongan` itself, where something is listening to
 * that state. Elsewhere, use `buildCariKerjaLinkDropdown` instead.
 */
export function buildCariKerjaDropdown(onSelectCategory: (category: string) => void): NavDropdownConfig {
  return {
    label: "Cari Kerja",
    items: JOB_CATEGORY_TABS.map((category) => ({
      label: category.label,
      onClick: () => onSelectCategory(category.label),
    })),
  };
}

/**
 * Cross-page variant of `buildCariKerjaDropdown` — for the Navbar on pages
 * other than `/manajemen-lowongan` (e.g. `/kursus`), where picking a
 * category needs to navigate there (with `?category=` set) rather than
 * update local state nothing on the current page is reading.
 */
export function buildCariKerjaLinkDropdown(): NavDropdownConfig {
  return {
    label: "Cari Kerja",
    items: JOB_CATEGORY_TABS.map((category) => ({
      label: category.label,
      href: `/manajemen-lowongan?category=${encodeURIComponent(category.label)}`,
    })),
  };
}
