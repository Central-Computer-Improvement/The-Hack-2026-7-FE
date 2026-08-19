/**
 * Local-only "saved to dashboard" bookmarks for job listings and courses,
 * kept in localStorage — same pattern as `courseProgress.ts`. There's no
 * backend for saved items yet (only auth is wired up, see `src/lib/api.ts`),
 * so this is a working prototype: swap for real API calls once a
 * saved-items endpoint exists.
 *
 * Backs the archive toggle on `JobCard` (`manageable` prop) and is read by
 * `/dashboard` to list what's been saved.
 */

export type SavedKind = "job" | "course";

const STORAGE_KEY: Record<SavedKind, string> = {
  job: "gradumate_saved_jobs",
  course: "gradumate_saved_courses",
};

function readIds(kind: SavedKind): string[] {
  if (typeof window === "undefined") return [];
  const raw = window.localStorage.getItem(STORAGE_KEY[kind]);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeIds(kind: SavedKind, ids: string[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY[kind], JSON.stringify(ids));
}

export function getSavedIds(kind: SavedKind): string[] {
  return readIds(kind);
}

export function isItemSaved(kind: SavedKind, id: string): boolean {
  return readIds(kind).includes(id);
}

/** Flips the saved state for `id` and returns the new state. */
export function toggleSavedItem(kind: SavedKind, id: string): boolean {
  const current = readIds(kind);
  const isSaved = current.includes(id);
  writeIds(
    kind,
    isSaved ? current.filter((savedId) => savedId !== id) : [...current, id],
  );
  return !isSaved;
}
