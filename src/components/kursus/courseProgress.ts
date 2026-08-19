/**
 * Local-only progress tracking for `/kursus/[id]` — completion state,
 * comments, and the visitor's own rating, all keyed by course id and kept in
 * localStorage. There's no backend for course progress yet (only auth is
 * wired up, see `src/lib/api.ts`), so this is a working prototype: swap for
 * real API calls once a courses/progress endpoint exists.
 */

export type CourseComment = {
  id: string;
  author: string;
  text: string;
  createdAt: string;
};

const COMPLETED_KEY = "gradumate_completed_courses";
const COMMENTS_KEY_PREFIX = "gradumate_course_comments_";
const RATING_KEY_PREFIX = "gradumate_course_rating_";

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  const raw = window.localStorage.getItem(key);
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

// --- Completion / certificate ------------------------------------------------

export function isCourseCompleted(courseId: string): boolean {
  return readJson<string[]>(COMPLETED_KEY, []).includes(courseId);
}

export function markCourseCompleted(courseId: string) {
  const current = readJson<string[]>(COMPLETED_KEY, []);
  if (!current.includes(courseId)) {
    writeJson(COMPLETED_KEY, [...current, courseId]);
  }
}

// --- Comments -----------------------------------------------------------------

export function getComments(courseId: string): CourseComment[] {
  return readJson<CourseComment[]>(COMMENTS_KEY_PREFIX + courseId, []);
}

export function addComment(courseId: string, author: string, text: string): CourseComment[] {
  const comment: CourseComment = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    author,
    text,
    createdAt: new Date().toISOString(),
  };
  const next = [...getComments(courseId), comment];
  writeJson(COMMENTS_KEY_PREFIX + courseId, next);
  return next;
}

// --- Rating (the visitor's own 1-5 star rating for this course) --------------

export function getUserRating(courseId: string): number {
  return readJson<number>(RATING_KEY_PREFIX + courseId, 0);
}

export function setUserRating(courseId: string, value: number) {
  writeJson(RATING_KEY_PREFIX + courseId, value);
}
