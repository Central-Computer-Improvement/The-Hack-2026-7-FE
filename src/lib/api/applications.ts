import { apiFetch } from "@/lib/api";
import type { Application } from "@/types/application";

/** The signed-in user's own applications (the backend scopes by `user_id`). */
export async function getApplications(): Promise<Application[]> {
    const { data } = await apiFetch<{ data: Application[] }>("/applications", {
        method: "GET",
        cache: "no-store",
    });
    return data;
}

export async function applyToJob(jobPostingId: number, message?: string): Promise<Application> {
    const { data } = await apiFetch<{ data: Application }>("/applications", {
        method: "POST",
        body: JSON.stringify({ job_posting_id: jobPostingId, message: message ?? null }),
    });
    return data;
}

export async function deleteApplication(id: number): Promise<void> {
    await apiFetch<{ message: string }>(`/applications/${id}`, { method: "DELETE" });
}
