import { JobPostingFormData } from "@/types/jobPosting";
import { getToken } from "@/lib/api";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api";

export async function submitJobPosting(data: JobPostingFormData): Promise<{ id: string }> {
    const payload = new FormData();

    payload.append("title", data.title);
    payload.append("categories", JSON.stringify(data.categories));
    payload.append("relatedDegrees", JSON.stringify(data.relatedDegrees));
    payload.append("searchTags", JSON.stringify(data.searchTags));
    payload.append("workType", data.workType ?? "");
    payload.append("workMode", data.workMode ?? "");
    payload.append("salaryCurrency", data.salaryCurrency);
    payload.append("salaryAmount", data.salaryAmount);
    payload.append("salaryPeriod", data.salaryPeriod);
    payload.append("benefits", JSON.stringify(data.benefits));
    payload.append("businessEmail", data.businessEmail);
    payload.append("workAddress", data.workAddress);
    payload.append("requirements", JSON.stringify(data.requirements.map((r) => r.text)));

    data.bannerImages.forEach((file) => payload.append("bannerImages", file));
    if (data.video) payload.append("video", data.video);
    data.supportingDocuments.forEach((file) => payload.append("supportingDocuments", file));

    const token = getToken();
    const res = await fetch(`${API_BASE_URL}/job-postings`, {
        method: "POST",
        // No Content-Type here on purpose — the browser sets
        // multipart/form-data with the right boundary for FormData bodies;
        // forcing one (as apiFetch's JSON default would) breaks the upload.
        headers: token ? { Authorization: `Bearer ${token}` } : undefined,
        body: payload,
    });

    if (!res.ok) {
        throw new Error(`Gagal menyimpan lowongan (status ${res.status})`);
    }

    return res.json();
}