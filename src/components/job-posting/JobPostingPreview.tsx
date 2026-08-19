import { JobPostingFormData } from "@/types/jobPosting";

interface PreviewProps {
    formData: JobPostingFormData;
    onClose: () => void;
}

const WORK_TYPE_LABEL: Record<string, string> = {
    "penuh-waktu": "Penuh-waktu",
    "paruh-waktu": "Paruh-waktu",
};

const WORK_MODE_LABEL: Record<string, string> = {
    "dimana-saja": "Bekerja Dimana Saja",
    "ke-lokasi": "Ke Lokasi",
};

export default function JobPostingPreview({ formData, onClose }: PreviewProps) {
    const bannerUrl = formData.bannerImages[0]
        ? URL.createObjectURL(formData.bannerImages[0])
        : null;

    return (
        <div className="mx-auto max-w-5xl pb-16">
            <div className="mb-8 flex items-center justify-between rounded-xl bg-[#0A66C2] px-6 py-4 text-white shadow-lg">
                <div className="flex items-center gap-3">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20 text-xs font-bold">i</span>
                    <p className="text-sm font-medium tracking-wide">Ini adalah tampilan lowongan yang akan dilihat kandidat</p>
                </div>
                <button
                    type="button"
                    onClick={onClose}
                    className="cursor-pointer rounded-lg bg-white/10 px-4 py-2 text-sm font-semibold transition-colors hover:bg-white/20"
                >
                    Tutup Pratinjau
                </button>
            </div>

            <div className="h-72 w-full overflow-hidden rounded-3xl bg-[#f3f4f6] shadow-inner">
                {bannerUrl ? (
                    <img src={bannerUrl} alt="Banner" className="h-full w-full object-cover" />
                ) : (
                    <div className="flex h-full items-center justify-center text-sm font-medium text-[#9ca3af]">
                        Belum ada banner / gambar
                    </div>
                )}
            </div>

            <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-3">
                <div className="lg:col-span-2">
                    <h1 className="text-3xl font-extrabold tracking-tight text-[#0A66C2]">
                        {formData.title || "Judul Lowongan Tidak Tersedia"}
                    </h1>

                    <div className="mt-8">
                        <h2 className="text-lg font-bold text-[#0A66C2]">Detail Projek</h2>
                        <div className="mt-4 grid grid-cols-2 gap-y-6 gap-x-4 sm:grid-cols-3 rounded-2xl border border-[#f3f4f6] bg-white p-6 shadow-sm">
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-wider text-[#667085]">Kategori</p>
                                <p className="mt-1 font-medium text-[#0A66C2]">{formData.categories.join(", ") || "-"}</p>
                            </div>
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-wider text-[#667085]">Waktu Kerja</p>
                                <p className="mt-1 font-medium text-[#0A66C2]">
                                    {formData.workType ? WORK_TYPE_LABEL[formData.workType] : "-"}
                                </p>
                            </div>
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-wider text-[#667085]">Sistem Kerja</p>
                                <p className="mt-1 font-medium text-[#0A66C2]">
                                    {formData.workMode ? WORK_MODE_LABEL[formData.workMode] : "-"}
                                </p>
                            </div>
                            <div className="col-span-2 sm:col-span-3 pt-2">
                                <p className="text-xs font-semibold uppercase tracking-wider text-[#667085]">Gelar Terkait</p>
                                <p className="mt-1 font-medium text-[#0A66C2]">{formData.relatedDegrees.join(", ") || "-"}</p>
                            </div>
                        </div>
                    </div>

                    {formData.benefits.length > 0 && (
                        <div className="mt-8">
                            <h2 className="text-lg font-bold text-[#0A66C2]">Keuntungan (Benefit)</h2>
                            <div className="mt-4 flex flex-wrap gap-2">
                                {formData.benefits.map((b) => (
                                    <span
                                        key={b}
                                        className="rounded-full bg-[#f3f4f6] border border-[#e5e7eb] px-4 py-2 text-sm font-semibold text-[#374151]"
                                    >
                                        {b}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="mt-8 rounded-2xl bg-[#f9fafb] p-6">
                        <h2 className="text-lg font-bold text-[#0A66C2]">Informasi Tambahan</h2>
                        <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2">
                            <div>
                                <p className="text-sm font-semibold text-[#0A66C2]">Lokasi Penempatan</p>
                                <p className="mt-1 text-sm text-[#4b5563]">{formData.workAddress || "-"}</p>
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-[#0A66C2]">Email Narahubung</p>
                                <p className="mt-1 text-sm text-[#4b5563]">{formData.businessEmail || "-"}</p>
                            </div>
                        </div>
                        {formData.searchTags.length > 0 && (
                            <div className="mt-6 border-t border-[#e5e7eb] pt-4">
                                <p className="text-sm font-semibold text-[#0A66C2]">Tagar Pencarian</p>
                                <p className="mt-1 text-sm text-[#667085]">
                                    {formData.searchTags.map((t) => `#${t}`).join(" ")}
                                </p>
                            </div>
                        )}
                    </div>
                </div>

                <aside className="h-fit rounded-3xl border border-[#f3f4f6] bg-white p-6 shadow-xl shadow-[#e5e7eb]/50">
                    <h2 className="text-lg font-bold text-[#0A66C2]">Persyaratan Wajib</h2>
                    <ul className="mt-5 flex flex-col gap-3 text-sm font-medium text-[#374151]">
                        {formData.requirements.length > 0 ? (
                            formData.requirements.map((r) => (
                                <li key={r.id} className="flex items-start gap-2">
                                    <svg className="mt-0.5 h-4 w-4 shrink-0 text-[#0A66C2]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                                    </svg>
                                    {r.text || "(kosong)"}
                                </li>
                            ))
                        ) : (
                            <li className="text-[#9ca3af] italic">Belum ada persyaratan...</li>
                        )}
                    </ul>

                    <div className="mt-8 rounded-2xl bg-[#0A66C2] p-4 text-center">
                        <p className="text-xs font-medium uppercase tracking-widest text-[#9ca3af]">Gaji Pokok</p>
                        <p className="mt-1 text-xl font-bold text-white">
                            {formData.salaryCurrency} {formData.salaryAmount || "0"}<span className="text-sm font-normal text-[#9ca3af]">/{formData.salaryPeriod}</span>
                        </p>
                    </div>

                    <button
                        type="button"
                        disabled
                        className="cursor-not-allowed mt-4 w-full rounded-xl bg-[#e5e7eb] py-3.5 text-sm font-bold text-[#667085] transition-colors"
                    >
                        Lamar Sekarang (Pratinjau)
                    </button>
                </aside>
            </div>
        </div>
    );
}