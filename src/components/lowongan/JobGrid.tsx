import JobCard from "../home/JobCard";
import { ALL_CATEGORY, ALL_DURATION, ALL_LOCATION, ALL_WORK_TYPE, JOB_LISTINGS, type JobFilters } from "./jobsData";

function matchesFilters(job: (typeof JOB_LISTINGS)[number], filters: JobFilters) {
  if (filters.category !== ALL_CATEGORY && job.category !== filters.category) return false;
  if (filters.duration !== ALL_DURATION && job.duration !== filters.duration) return false;
  if (filters.workType !== ALL_WORK_TYPE && job.workType !== filters.workType) return false;
  if (filters.location !== ALL_LOCATION && job.location !== filters.location) return false;

  const query = filters.search.trim().toLowerCase();
  if (query && !job.title.toLowerCase().includes(query)) return false;

  const navQuery = filters.navSearch.trim().toLowerCase();
  if (navQuery && !job.title.toLowerCase().includes(navQuery)) return false;

  return true;
}

export default function JobGrid({
  manageable = false,
  filters,
  items = JOB_LISTINGS,
  onItemToggle,
  emptyState,
}: {
  manageable?: boolean;
  filters?: JobFilters;
  /** Source list to filter/render — defaults to the full listing. Pass a subset (e.g. saved-only) to reuse this grid elsewhere. */
  items?: typeof JOB_LISTINGS;
  /** Called with a job's id and its new saved state whenever its archive toggle is used. */
  onItemToggle?: (id: string, saved: boolean) => void;
  /** Overrides the "nothing to show" copy — e.g. for a saved-items list where "no matches" isn't quite right. */
  emptyState?: { title: string; subtitle: string };
}) {
  const jobs = filters ? items.filter((job) => matchesFilters(job, filters)) : items;

  if (jobs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-[#e0e0e0] bg-white py-16 text-center">
        <p className="text-[15px] font-semibold text-[#374151]">
          {emptyState?.title ?? "Tidak ada lowongan yang cocok"}
        </p>
        <p className="text-[13px] text-[#9ca3af]">
          {emptyState?.subtitle ?? "Coba ubah filter atau kata kunci pencarian kamu."}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {jobs.map((job) => (
        <JobCard
          key={job.id}
          {...job}
          kind="job"
          manageable={manageable}
          onManage={onItemToggle ? (saved) => onItemToggle(job.id, saved) : undefined}
        />
      ))}
    </div>
  );
}
