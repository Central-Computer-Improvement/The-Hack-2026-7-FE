"use client";

import { JobPostingFormData, WorkType, WorkMode, SalaryPeriod } from "@/types/jobPosting";
import TagInput from "../TagInput";

interface Step1Props {
    formData: JobPostingFormData;
    updateFormData: (patch: Partial<JobPostingFormData>) => void;
}

const WORK_TYPES: { key: WorkType; label: string }[] = [
    { key: "penuh-waktu", label: "Penuh-waktu" },
    { key: "paruh-waktu", label: "Paruh-waktu" },
];

const WORK_MODES: { key: WorkMode; label: string }[] = [
    { key: "dimana-saja", label: "Dimana Saja (Remote)" },
    { key: "ke-lokasi", label: "Ke Lokasi Pekerjaan (On-site)" },
];

const SALARY_PERIODS: SalaryPeriod[] = ["jam", "hari", "bulan", "tahun"];

export default function Step1ProjectSummary({ formData, updateFormData }: Step1Props) {
    return (
        <div className="mx-auto flex max-w-5xl flex-col gap-12 pb-16">
            <section className="rounded-2xl border border-[#f3f4f6] bg-white p-6 shadow-sm sm:p-8">
                <div className="mb-8">
                    <h2 className="text-2xl font-bold tracking-tight text-[#0A66C2]">Ringkasan Projek</h2>
                    <p className="mt-2 text-[#667085]">Lengkapi detail dasar mengenai pekerjaan ini.</p>
                </div>

                <div className="flex flex-col gap-8">
                    <div>
                        <h3 className="text-sm font-semibold text-[#0A66C2]">Judul Lowongan</h3>
                        <p className="mt-1 text-sm text-[#667085]">
                            Gunakan judul yang jelas dan spesifik agar mudah ditemukan pelamar.
                        </p>
                        <input
                            value={formData.title}
                            onChange={(e) => updateFormData({ title: e.target.value })}
                            placeholder="Contoh: Senior UI/UX Designer"
                            maxLength={67}
                            className="mt-3 w-full rounded-xl border border-[#e5e7eb] bg-[#f9fafb] px-4 py-3 text-sm text-[#12161c] outline-none transition-all focus:border-[#0A66C2] focus:bg-white focus:ring-1 focus:ring-[#0A66C2] placeholder:text-[#9ca3af]"
                        />
                        <p className="mt-2 text-right text-xs font-medium text-[#9ca3af]">
                            {formData.title.length}/67 karakter
                        </p>
                    </div>

                    <div className="h-px w-full bg-[#f3f4f6]" />

                    <TagInput
                        label="Kategori"
                        description="Pilih kategori yang paling menggambarkan bidang pekerjaan."
                        addLabel="Tambahkan Kategori"
                        values={formData.categories}
                        onChange={(categories) => updateFormData({ categories })}
                    />

                    <TagInput
                        label="Gelar Terkait"
                        description="Kualifikasi pendidikan yang diharapkan."
                        addLabel="Tambahkan Gelar"
                        values={formData.relatedDegrees}
                        onChange={(relatedDegrees) => updateFormData({ relatedDegrees })}
                    />

                    <TagInput
                        label="Tagar Pencarian (Opsional)"
                        addLabel="Tambahkan Tagar"
                        placeholder="Contoh: #design #figma"
                        values={formData.searchTags}
                        onChange={(searchTags) => updateFormData({ searchTags })}
                    />
                </div>
            </section>

            <section className="rounded-2xl border border-[#f3f4f6] bg-white p-6 shadow-sm sm:p-8">
                <div className="mb-8">
                    <h2 className="text-2xl font-bold tracking-tight text-[#0A66C2]">Kompensasi & Kondisi Kerja</h2>
                    <p className="mt-2 text-[#667085]">Transparansi gaji dan sistem kerja membantu menarik kandidat terbaik.</p>
                </div>

                <div className="flex flex-col gap-10">
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                        <div>
                            <h3 className="text-sm font-semibold text-[#0A66C2]">Tipe Pekerjaan</h3>
                            <p className="mt-1 text-sm text-[#667085] mb-4">Pilih jenis waktu kerja.</p>
                            <div className="flex flex-col gap-3">
                                {WORK_TYPES.map((opt) => (
                                    <label key={opt.key} className="flex cursor-pointer items-center gap-3 rounded-lg border border-[#e5e7eb] p-3 transition-colors hover:bg-[#f9fafb] has-[:checked]:border-[#0A66C2] has-[:checked]:bg-[#f9fafb]">
                                        <input
                                            type="checkbox"
                                            checked={formData.workType === opt.key}
                                            onChange={() =>
                                                updateFormData({
                                                    workType: formData.workType === opt.key ? null : opt.key,
                                                })
                                            }
                                            className="h-4 w-4 rounded border-[#d1d5db] text-[#0A66C2] focus:ring-[#0A66C2]"
                                        />
                                        <span className="text-sm font-medium text-[#374151]">{opt.label}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h3 className="text-sm font-semibold text-[#0A66C2]">Lokasi Kerja</h3>
                            <p className="mt-1 text-sm text-[#667085] mb-4">Tentukan sistem kehadiran.</p>
                            <div className="flex flex-col gap-3">
                                {WORK_MODES.map((opt) => (
                                    <label key={opt.key} className="flex cursor-pointer items-center gap-3 rounded-lg border border-[#e5e7eb] p-3 transition-colors hover:bg-[#f9fafb] has-[:checked]:border-[#0A66C2] has-[:checked]:bg-[#f9fafb]">
                                        <input
                                            type="checkbox"
                                            checked={formData.workMode === opt.key}
                                            onChange={() =>
                                                updateFormData({
                                                    workMode: formData.workMode === opt.key ? null : opt.key,
                                                })
                                            }
                                            className="h-4 w-4 rounded border-[#d1d5db] text-[#0A66C2] focus:ring-[#0A66C2]"
                                        />
                                        <span className="text-sm font-medium text-[#374151]">{opt.label}</span>
                                    </label>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold text-[#0A66C2]">Gaji Pokok</h3>
                        <p className="mt-1 text-sm text-[#667085] mb-3">Estimasi kompensasi yang akan diterima.</p>
                        <div className="flex max-w-md items-center gap-2 rounded-xl border border-[#e5e7eb] bg-[#f9fafb] p-1.5 transition-all focus-within:border-[#0A66C2] focus-within:bg-white focus-within:ring-1 focus-within:ring-[#0A66C2]">
                            <select
                                value={formData.salaryCurrency}
                                onChange={(e) => updateFormData({ salaryCurrency: e.target.value })}
                                className="cursor-pointer rounded-lg bg-transparent px-3 py-2 text-sm font-semibold text-[#12161c] outline-none hover:bg-[#f3f4f6]"
                            >
                                <option value="IDR">IDR</option>
                                <option value="USD">USD</option>
                            </select>
                            <div className="h-6 w-px bg-[#e5e7eb]" />
                            <input
                                value={formData.salaryAmount}
                                onChange={(e) => updateFormData({ salaryAmount: e.target.value })}
                                placeholder="0"
                                inputMode="numeric"
                                className="w-full bg-transparent px-3 py-2 text-sm font-medium text-[#12161c] outline-none placeholder:text-[#9ca3af]"
                            />
                            <div className="h-6 w-px bg-[#e5e7eb]" />
                            <select
                                value={formData.salaryPeriod}
                                onChange={(e) =>
                                    updateFormData({ salaryPeriod: e.target.value as SalaryPeriod })
                                }
                                className="cursor-pointer rounded-lg bg-transparent px-3 py-2 text-sm font-semibold text-[#12161c] outline-none hover:bg-[#f3f4f6]"
                            >
                                {SALARY_PERIODS.map((p) => (
                                    <option key={p} value={p}>
                                        /{p.charAt(0).toUpperCase() + p.slice(1)}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="h-px w-full bg-[#f3f4f6]" />

                    <TagInput
                        label="Benefit Tambahan (Opsional)"
                        description="Misal: Asuransi, Makan Siang, Perangkat Kerja, dll."
                        addLabel="Tambahkan Benefit"
                        values={formData.benefits}
                        onChange={(benefits) => updateFormData({ benefits })}
                    />

                    <div>
                        <h3 className="text-sm font-semibold text-[#0A66C2]">Email Narahubung</h3>
                        <p className="mt-1 text-sm text-[#667085] mb-3">
                            Email resmi yang dapat dihubungi kandidat pelamar.
                        </p>
                        <input
                            value={formData.businessEmail}
                            onChange={(e) => updateFormData({ businessEmail: e.target.value })}
                            placeholder="hr@perusahaan.com"
                            type="email"
                            className="w-full max-w-md rounded-xl border border-[#e5e7eb] bg-[#f9fafb] px-4 py-3 text-sm text-[#12161c] outline-none transition-all focus:border-[#0A66C2] focus:bg-white focus:ring-1 focus:ring-[#0A66C2] placeholder:text-[#9ca3af]"
                        />
                    </div>

                    {formData.workMode === "ke-lokasi" && (
                        <div>
                            <h3 className="text-sm font-semibold text-[#0A66C2]">
                                Alamat Kantor / Lokasi Kerja
                            </h3>
                            <p className="mt-1 text-sm text-[#667085] mb-3">Detail lokasi kehadiran fisik.</p>
                            <input
                                value={formData.workAddress}
                                onChange={(e) => updateFormData({ workAddress: e.target.value })}
                                placeholder="Gedung X, Jl. Sudirman No. 1..."
                                className="w-full rounded-xl border border-[#e5e7eb] bg-[#f9fafb] px-4 py-3 text-sm text-[#12161c] outline-none transition-all focus:border-[#0A66C2] focus:bg-white focus:ring-1 focus:ring-[#0A66C2] placeholder:text-[#9ca3af]"
                            />
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
}