export type WorkType = "penuh-waktu" | "paruh-waktu";
export type WorkMode = "dimana-saja" | "ke-lokasi";
export type SalaryPeriod = "jam" | "hari" | "bulan" | "tahun";

export interface Requirement {
    id: string;
    text: string;
}

export interface JobPostingFormData {
    title: string;
    categories: string[];
    relatedDegrees: string[];
    searchTags: string[];
    workType: WorkType | null;
    workMode: WorkMode | null;
    salaryCurrency: string;
    salaryAmount: string;
    salaryPeriod: SalaryPeriod;
    benefits: string[];
    businessEmail: string;
    workAddress: string;
    requirements: Requirement[];
    bannerImages: File[];
    video: File | null;
    supportingDocuments: File[];
}

export function createEmptyJobPostingForm(): JobPostingFormData {
    return {
        title: "",
        categories: [],
        relatedDegrees: [],
        searchTags: [],
        workType: null,
        workMode: null,
        salaryCurrency: "IDR",
        salaryAmount: "",
        salaryPeriod: "jam",
        benefits: [],
        businessEmail: "",
        workAddress: "",
        requirements: [],
        bannerImages: [],
        video: null,
        supportingDocuments: [],
    };
}