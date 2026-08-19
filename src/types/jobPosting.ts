import { EMPLOYMENT_TYPES, type EmploymentType } from "./application";

export { EMPLOYMENT_TYPES };
export type { EmploymentType };

/**
 * Mirrors exactly what `JobPostingController@store` accepts. The form used to
 * also collect banner images, a video, PDFs, benefits, search tags, free-text
 * requirements and related degrees — none of which the backend has columns or
 * an upload route for, so every one of those was thrown away on submit.
 */
export interface JobPostingFormData {
    title: string;
    description: string;
    location: string;
    /** Kept as a string for the input; parsed to a number on submit. */
    salary: string;
    employmentType: EmploymentType | null;
    /** YYYY-MM-DD */
    closingDate: string;
}

export function createEmptyJobPostingForm(): JobPostingFormData {
    return {
        title: "",
        description: "",
        location: "",
        salary: "",
        employmentType: null,
        closingDate: "",
    };
}

/** Field-level validation mirroring the backend's rules, so users see problems before a 422. */
export function validateJobPostingForm(form: JobPostingFormData): string | null {
    if (!form.title.trim()) return "Judul lowongan wajib diisi.";
    if (form.title.length > 150) return "Judul lowongan maksimal 150 karakter.";
    if (!form.description.trim()) return "Deskripsi pekerjaan wajib diisi.";
    if (!form.location.trim()) return "Lokasi wajib diisi.";
    if (form.location.length > 150) return "Lokasi maksimal 150 karakter.";
    if (!form.salary.trim()) return "Gaji wajib diisi.";

    const salary = Number(form.salary);
    if (!Number.isFinite(salary) || salary < 0) return "Gaji harus berupa angka yang valid.";

    if (!form.employmentType) return "Tipe pekerjaan wajib dipilih.";
    if (!form.closingDate) return "Tanggal penutupan wajib diisi.";

    return null;
}
