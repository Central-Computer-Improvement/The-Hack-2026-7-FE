import Link from "next/link";
import JobCard from "@/components/home/JobCard";
import { ALL_CATEGORY, ALL_DURATION, ALL_FORMAT, COURSE_LISTINGS, type CourseFilters } from "./coursesData";

function matchesFilters(course: (typeof COURSE_LISTINGS)[number], filters: CourseFilters) {
  if (filters.category !== ALL_CATEGORY && course.category !== filters.category) return false;
  if (filters.format !== ALL_FORMAT && course.format !== filters.format) return false;
  if (filters.duration !== ALL_DURATION && course.duration !== filters.duration) return false;

  const query = filters.search.trim().toLowerCase();
  if (query && !course.title.toLowerCase().includes(query)) return false;

  const navQuery = filters.navSearch.trim().toLowerCase();
  if (navQuery && !course.title.toLowerCase().includes(navQuery)) return false;

  return true;
}

/** Same card component and grid layout as `lowongan/JobGrid` — `duration` maps to
 * `JobCard`'s clock-icon slot, `rating` renders the star row, both shown together. */
export default function KursusGrid({
  filters,
  items = COURSE_LISTINGS,
  onItemToggle,
  emptyState,
}: {
  filters?: CourseFilters;
  /** Source list to filter/render — defaults to the full listing. Pass a subset (e.g. saved-only) to reuse this grid elsewhere. */
  items?: typeof COURSE_LISTINGS;
  /** Called with a course's id and its new saved state whenever its archive toggle is used. */
  onItemToggle?: (id: string, saved: boolean) => void;
  /** Overrides the "nothing to show" copy — e.g. for a saved-items list where "no matches" isn't quite right. */
  emptyState?: { title: string; subtitle: string };
}) {
  const courses = filters ? items.filter((course) => matchesFilters(course, filters)) : items;

  if (courses.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-[#e0e0e0] bg-white py-16 text-center">
        <p className="text-[15px] font-semibold text-[#374151]">
          {emptyState?.title ?? "Tidak ada kursus yang cocok"}
        </p>
        <p className="text-[13px] text-[#9ca3af]">
          {emptyState?.subtitle ?? "Coba ubah filter atau kata kunci pencarian kamu."}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {courses.map((course) => (
        <Link
          key={course.id}
          href={`/kursus/${course.id}`}
          className="block no-underline transition-transform hover:-translate-y-0.5"
        >
          <JobCard
            id={course.id}
            kind="course"
            title={course.title}
            description={course.description}
            schedule={course.duration}
            rating={course.rating}
            imageSrc={course.imageSrc}
            manageable
            onManage={onItemToggle ? (saved) => onItemToggle(course.id, saved) : undefined}
          />
        </Link>
      ))}
    </div>
  );
}
