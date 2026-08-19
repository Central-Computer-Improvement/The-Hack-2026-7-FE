/** Mirrors the backend `companies` table. */
export interface Company {
    id: number;
    company_name: string;
    description: string | null;
    location: string | null;
    website: string | null;
    logo: string | null;
}

/** Mirrors the backend `job_postings` table (see BE `JobPostingController`). */
export interface JobPosting {
    id: number;
    company_id: number;
    title: string;
    description: string;
    /** Matches the frontend's category list; null on rows created before the column existed. */
    category: string | null;
    location: string;
    /** Laravel serializes `decimal:2` as a string, e.g. "4500000.00". */
    salary: string;
    employment_type: EmploymentType;
    closing_date: string;
    created_at: string;
    updated_at: string;
    company?: Company;
}

export const EMPLOYMENT_TYPES = ["Full Time", "Part Time", "Internship", "Contract"] as const;
export type EmploymentType = (typeof EMPLOYMENT_TYPES)[number];

/** Backend stores these in English; the UI is Indonesian. */
export const EMPLOYMENT_TYPE_LABEL: Record<EmploymentType, string> = {
    "Full Time": "Penuh-waktu",
    "Part Time": "Paruh-waktu",
    Internship: "Magang",
    Contract: "Kontrak",
};

export const APPLICATION_STATUSES = ["Pending", "Reviewed", "Interview", "Accepted", "Rejected"] as const;
export type ApplicationStatus = (typeof APPLICATION_STATUSES)[number];

export const APPLICATION_STATUS_LABEL: Record<ApplicationStatus, string> = {
    Pending: "Menunggu",
    Reviewed: "Ditinjau",
    Interview: "Wawancara",
    Accepted: "Diterima",
    Rejected: "Ditolak",
};

/** Mirrors the backend `applications` table (see BE `ApplicationController`). */
export interface Application {
    id: number;
    user_id: number;
    job_posting_id: number;
    message: string | null;
    status: ApplicationStatus;
    applied_date: string;
    created_at: string;
    updated_at: string;
    /**
     * Present on index/show — the controller eager-loads `jobPosting.company`.
     * Note the snake_case key: Eloquent serializes the `jobPosting()` relation
     * as `job_posting`, not as the method name.
     */
    job_posting?: JobPosting;
}
