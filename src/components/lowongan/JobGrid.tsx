import JobCard from "../home/JobCard";
import { EMPLOYMENT_TYPE_LABEL, type JobPosting } from "@/types/application";
import { ALL_CATEGORY, ALL_DURATION, ALL_LOCATION, type JobFilters } from "./jobsData";

/**
 * Client-side narrowing on top of whatever the API already filtered.
 *
 * `search`/`location`/`duration` are sent to the backend as query params, so
 * they're normally already applied; they're re-checked here because the grid
 * is also used with a pre-fetched list (the dashboard's saved jobs).
 *
 * `category` and `navSearch` are client-side only — `job_postings` has no
 * category column, so a category is matched as text against the title and
 * description.
 */
function matchesFilters(job: JobPosting, filters: JobFilters) {
  if (filters.duration !== ALL_DURATION && EMPLOYMENT_TYPE_LABEL[job.employment_type] !== filters.duration) {
    return false;
  }
  if (filters.location !== ALL_LOCATION && !job.location.toLowerCase().includes(filters.location.toLowerCase())) {
    return false;
  }

  const haystack = `${job.title} ${job.description}`.toLowerCase();

  if (filters.category !== ALL_CATEGORY && !haystack.includes(filters.category.toLowerCase())) return false;

  const query = filters.search.trim().toLowerCase();
  if (query && !haystack.includes(query)) return false;

  const navQuery = filters.navSearch.trim().toLowerCase();
  if (navQuery && !haystack.includes(navQuery)) return false;

  return true;
}

function formatSalary(salary: string) {
  const value = Number(salary);
  if (!Number.isFinite(value)) return undefined;
  return `IDR ${value.toLocaleString("id-ID")}`;
}

export default function JobGrid({
  jobs,
  manageable = false,
  filters,
  isLoading = false,
  error,
  onItemToggle,
  emptyState,
}: {
  jobs: JobPosting[];
  manageable?: boolean;
  filters?: JobFilters;
  isLoading?: boolean;
  error?: string | null;
  /** Called with a job's id and its new saved state whenever its archive toggle is used. */
  onItemToggle?: (id: string, saved: boolean) => void;
  /** Overrides the "nothing to show" copy — e.g. for a saved-items list where "no matches" isn't quite right. */
  emptyState?: { title: string; subtitle: string };
}) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-[300px] animate-pulse rounded-lg bg-[#f3f4f6]" />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-[#fecaca] bg-red-50 py-16 text-center">
        <p className="text-[15px] font-semibold text-red-600">{error}</p>
        <p className="text-[13px] text-red-400">Pastikan server backend sedang berjalan, lalu muat ulang halaman.</p>
      </div>
    );
  }

  const visible = filters ? jobs.filter((job) => matchesFilters(job, filters)) : jobs;

  if (visible.length === 0) {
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
      {visible.map((job) => (
        <JobCard
          key={job.id}
          id={String(job.id)}
          kind="job"
          title={job.title}
          description={job.description}
          salary={formatSalary(job.salary)}
          schedule={EMPLOYMENT_TYPE_LABEL[job.employment_type]}
          manageable={manageable}
          onManage={onItemToggle ? (saved) => onItemToggle(String(job.id), saved) : undefined}
        />
      ))}
    </div>
  );
}
