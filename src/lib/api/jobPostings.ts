import { apiFetch } from "@/lib/api";
import type { EmploymentType, JobPosting } from "@/types/application";

/** Laravel's paginator envelope. */
interface Paginated<T> {
    current_page: number;
    data: T[];
    last_page: number;
    per_page: number;
    total: number;
}

export interface JobPostingQuery {
    search?: string;
    category?: string;
    location?: string;
    employment_type?: EmploymentType;
}

/**
 * Public listing — `GET /job-postings` sits outside the jwt middleware group,
 * so this works logged out too. `search`, `category`, `location` and
 * `employment_type` all filter server-side; there is still no work-mode
 * column to filter on.
 */
export async function getJobPostings(query: JobPostingQuery = {}): Promise<JobPosting[]> {
    const params = new URLSearchParams();
    if (query.search?.trim()) params.set("search", query.search.trim());
    if (query.category) params.set("category", query.category);
    if (query.location) params.set("location", query.location);
    if (query.employment_type) params.set("employment_type", query.employment_type);

    const qs = params.toString();
    const { data } = await apiFetch<{ data: Paginated<JobPosting> }>(`/job-postings${qs ? `?${qs}` : ""}`, {
        method: "GET",
        cache: "no-store",
    });
    return data.data;
}

export async function getJobPosting(id: number | string): Promise<JobPosting> {
    const { data } = await apiFetch<{ data: JobPosting }>(`/job-postings/${id}`, {
        method: "GET",
        cache: "no-store",
    });
    return data;
}

/** Exactly the fields `JobPostingController@store` validates — nothing else is stored. */
export interface JobPostingPayload {
    company_id: number;
    title: string;
    description: string;
    location: string;
    salary: number;
    employment_type: EmploymentType;
    /** YYYY-MM-DD */
    closing_date: string;
}

export async function createJobPosting(payload: JobPostingPayload): Promise<JobPosting> {
    const { data } = await apiFetch<{ data: JobPosting }>("/job-postings", {
        method: "POST",
        body: JSON.stringify(payload),
    });
    return data;
}
