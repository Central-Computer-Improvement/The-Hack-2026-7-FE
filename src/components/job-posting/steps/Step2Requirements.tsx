"use client";

import { JobPostingFormData, Requirement } from "@/types/jobPosting";

interface Step2Props {
    formData: JobPostingFormData;
    updateFormData: (patch: Partial<JobPostingFormData>) => void;
}

function TrashIcon() {
    return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.5}>
            <path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0-1 14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2L4 6h16z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

export default function Step2Requirements({ formData, updateFormData }: Step2Props) {
    function addRequirement() {
        const newReq: Requirement = { id: crypto.randomUUID(), text: "" };
        updateFormData({ requirements: [...formData.requirements, newReq] });
    }

    function updateRequirement(id: string, text: string) {
        updateFormData({
            requirements: formData.requirements.map((r) => (r.id === id ? { ...r, text } : r)),
        });
    }

    function removeRequirement(id: string) {
        updateFormData({ requirements: formData.requirements.filter((r) => r.id !== id) });
    }

    return (
        <div className="mx-auto max-w-5xl pb-16">
            <div className="mb-8">
                <h2 className="text-2xl font-bold tracking-tight text-[#0A66C2]">Persyaratan Kandidat</h2>
                <p className="mt-2 text-[#667085]">
                    Beri tahu pelamar kualifikasi atau kemampuan spesifik apa yang harus mereka miliki.
                </p>
            </div>

            <div className="rounded-2xl border border-[#f3f4f6] bg-white p-6 shadow-sm sm:p-8">
                <div className="flex flex-col gap-4">
                    {formData.requirements.map((req, idx) => (
                        <div
                            key={req.id}
                            className="group flex items-center gap-3 rounded-xl border border-transparent p-1 transition-colors hover:border-[#f3f4f6] hover:bg-[#f9fafb]"
                        >
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f3f4f6] text-sm font-semibold text-[#667085]">
                                {idx + 1}
                            </span>
                            <input
                                value={req.text}
                                onChange={(e) => updateRequirement(req.id, e.target.value)}
                                placeholder="Contoh: Pengalaman minimal 2 tahun menggunakan React"
                                className="flex-1 rounded-lg border border-[#e5e7eb] bg-white px-4 py-3 text-sm text-[#12161c] outline-none transition-all focus:border-[#0A66C2] focus:ring-1 focus:ring-[#0A66C2] placeholder:text-[#9ca3af]"
                            />
                            <button
                                type="button"
                                onClick={() => removeRequirement(req.id)}
                                className="cursor-pointer flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-[#9ca3af] transition-colors hover:bg-red-50 hover:text-red-500"
                                aria-label="Hapus persyaratan"
                            >
                                <TrashIcon />
                            </button>
                        </div>
                    ))}
                </div>

                <div className="mt-6 border-t border-dashed border-[#e5e7eb] pt-6">
                    <button
                        type="button"
                        onClick={addRequirement}
                        className="cursor-pointer flex items-center gap-2 rounded-xl border border-[#e5e7eb] bg-[#f9fafb] px-5 py-3 text-sm font-semibold text-[#374151] transition-all hover:border-[#d1d5db] hover:bg-white"
                    >
                        <svg className="h-5 w-5 text-[#667085]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                        </svg>
                        Tambah Persyaratan
                    </button>
                </div>
            </div>
        </div>
    );
}