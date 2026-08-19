import { EMPLOYMENT_TYPE_LABEL } from "@/types/application";
import { JobPostingFormData } from "@/types/jobPosting";

interface PreviewProps {
    formData: JobPostingFormData;
    onClose: () => void;
}

function formatSalary(salary: string) {
    const value = Number(salary);
    if (!salary.trim() || !Number.isFinite(value)) return "-";
    return `IDR ${value.toLocaleString("id-ID")}`;
}

function formatDate(value: string) {
    if (!value) return "-";
    return new Date(value).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
}

export default function JobPostingPreview({ formData, onClose }: PreviewProps) {
    return (
        <div className="mx-auto max-w-3xl pb-16">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-gradient-to-r from-[#0A66C2] to-[#0078F0] px-6 py-4 text-white shadow-lg">
                <div className="flex items-center gap-3">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20 text-xs font-bold">
                        i
                    </span>
                    <p className="text-sm font-medium">Ini tampilan lowongan yang akan dilihat kandidat</p>
                </div>
                <button
                    type="button"
                    onClick={onClose}
                    className="cursor-pointer rounded-lg bg-white/15 px-4 py-2 text-sm font-semibold transition-colors hover:bg-white/25"
                >
                    Tutup Pratinjau
                </button>
            </div>

            <div className="rounded-2xl border border-[#e5e7eb] bg-white p-6 shadow-sm sm:p-8">
                <h1 className="font-[family-name:var(--font-plus-jakarta)] text-[28px] font-bold text-[#0A66C2]">
                    {formData.title || "Judul Lowongan Belum Diisi"}
                </h1>

                <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-6 rounded-2xl border border-[#f3f4f6] bg-[#f9fafb] p-6 sm:grid-cols-4">
                    <div>
                        <p className="text-xs font-semibold tracking-wider text-[#667085] uppercase">Lokasi</p>
                        <p className="mt-1 font-medium text-[#12161c]">{formData.location || "-"}</p>
                    </div>
                    <div>
                        <p className="text-xs font-semibold tracking-wider text-[#667085] uppercase">Tipe</p>
                        <p className="mt-1 font-medium text-[#12161c]">
                            {formData.employmentType ? EMPLOYMENT_TYPE_LABEL[formData.employmentType] : "-"}
                        </p>
                    </div>
                    <div>
                        <p className="text-xs font-semibold tracking-wider text-[#667085] uppercase">Gaji</p>
                        <p className="mt-1 font-medium text-[#12161c]">{formatSalary(formData.salary)}</p>
                    </div>
                    <div>
                        <p className="text-xs font-semibold tracking-wider text-[#667085] uppercase">Ditutup</p>
                        <p className="mt-1 font-medium text-[#12161c]">{formatDate(formData.closingDate)}</p>
                    </div>
                </div>

                <div className="mt-8">
                    <h2 className="text-lg font-bold text-[#0A66C2]">Deskripsi Pekerjaan</h2>
                    <p className="mt-3 text-[15px] leading-relaxed whitespace-pre-line text-[#333333]">
                        {formData.description || "Belum ada deskripsi."}
                    </p>
                </div>

                <button
                    type="button"
                    disabled
                    className="mt-8 w-full cursor-not-allowed rounded-xl bg-[#e5e7eb] py-3.5 text-sm font-bold text-[#667085]"
                >
                    Lamar Sekarang (Pratinjau)
                </button>
            </div>
        </div>
    );
}
