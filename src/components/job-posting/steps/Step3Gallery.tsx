"use client";

import { useRef } from "react";
import { JobPostingFormData } from "@/types/jobPosting";

interface Step3Props {
    formData: JobPostingFormData;
    updateFormData: (patch: Partial<JobPostingFormData>) => void;
}

function ImagePlaceholderIcon() {
    return (
        <svg viewBox="0 0 24 24" className="h-8 w-8 text-[#d1d5db] transition-colors group-hover:text-[#667085]" fill="none" stroke="currentColor" strokeWidth={1.5}>
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path d="M21 15l-5-5L5 21" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

function TrashIcon() {
    return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2}>
            <path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0-1 14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2L4 6h16z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

function UploadBox({
    previewUrl,
    onClick,
    onRemove,
}: {
    previewUrl?: string;
    onClick: () => void;
    onRemove?: () => void;
}) {
    return (
        <div className="group relative h-36 w-36 shrink-0 overflow-hidden rounded-2xl border-2 border-dashed border-[#e5e7eb] bg-[#f9fafb] transition-colors hover:border-[#9ca3af] hover:bg-[#f3f4f6]">
            <button
                type="button"
                onClick={onClick}
                className="cursor-pointer flex h-full w-full items-center justify-center focus:outline-none"
            >
                {previewUrl ? (
                    <img src={previewUrl} alt="" className="h-full w-full object-cover" />
                ) : (
                    <ImagePlaceholderIcon />
                )}
            </button>
            {previewUrl && onRemove && (
                <button
                    type="button"
                    onClick={onRemove}
                    className="cursor-pointer absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-[#4b5563] shadow-sm transition-all hover:bg-red-50 hover:text-red-600"
                    aria-label="Hapus file"
                >
                    <TrashIcon />
                </button>
            )}
        </div>
    );
}

export default function Step3Gallery({ formData, updateFormData }: Step3Props) {
    const imageInputRef = useRef<HTMLInputElement>(null);
    const videoInputRef = useRef<HTMLInputElement>(null);
    const docInputRef = useRef<HTMLInputElement>(null);

    function handleImagesSelected(files: FileList | null) {
        if (!files) return;
        const newFiles = Array.from(files).slice(0, 20 - formData.bannerImages.length);
        updateFormData({ bannerImages: [...formData.bannerImages, ...newFiles] });
    }

    function handleVideoSelected(files: FileList | null) {
        if (!files || files.length === 0) return;
        updateFormData({ video: files[0] });
    }

    function handleDocsSelected(files: FileList | null) {
        if (!files) return;
        const newFiles = Array.from(files).slice(0, 2 - formData.supportingDocuments.length);
        updateFormData({ supportingDocuments: [...formData.supportingDocuments, ...newFiles] });
    }

    return (
        <div className="mx-auto flex max-w-5xl flex-col gap-12 pb-16">
            <div>
                <h2 className="text-2xl font-bold tracking-tight text-[#0A66C2]">Media & Galeri</h2>
                <p className="mt-2 text-[#667085]">Buat lowongan Anda lebih menarik dengan visual yang baik.</p>
            </div>

            <section className="rounded-2xl border border-[#f3f4f6] bg-white p-6 shadow-sm sm:p-8">
                <h3 className="text-lg font-semibold text-[#0A66C2]">Foto/Banner Lowongan</h3>
                <p className="mt-1 text-sm text-[#667085]">
                    Unggah hingga 20 gambar (.jpg atau .png), maksimal 10MB per file dan resolusi kurang dari 4.000 piksel.
                </p>
                <div className="mt-6 flex flex-wrap gap-4">
                    {formData.bannerImages.map((file, idx) => (
                        <UploadBox
                            key={idx}
                            previewUrl={URL.createObjectURL(file)}
                            onClick={() => imageInputRef.current?.click()}
                            onRemove={() =>
                                updateFormData({
                                    bannerImages: formData.bannerImages.filter((_, i) => i !== idx),
                                })
                            }
                        />
                    ))}
                    {formData.bannerImages.length < 20 && (
                        <UploadBox onClick={() => imageInputRef.current?.click()} />
                    )}
                </div>
                <input
                    ref={imageInputRef}
                    type="file"
                    accept="image/jpeg,image/png"
                    multiple
                    hidden
                    onChange={(e) => handleImagesSelected(e.target.files)}
                />
            </section>

            <section className="rounded-2xl border border-[#f3f4f6] bg-white p-6 shadow-sm sm:p-8">
                <h3 className="text-lg font-semibold text-[#0A66C2]">Video Suasana Kerja</h3>
                <p className="mt-1 text-sm text-[#667085]">
                    Unggah 1 video (.mp4), maksimal 100MB dan durasi di bawah 90 detik. Disarankan &lt; 60 detik.
                </p>
                <div className="mt-6">
                    <UploadBox
                        previewUrl={formData.video ? URL.createObjectURL(formData.video) : undefined}
                        onClick={() => videoInputRef.current?.click()}
                        onRemove={() => updateFormData({ video: null })}
                    />
                </div>
                <input
                    ref={videoInputRef}
                    type="file"
                    accept="video/mp4"
                    hidden
                    onChange={(e) => handleVideoSelected(e.target.files)}
                />
            </section>

            <section className="rounded-2xl border border-[#f3f4f6] bg-white p-6 shadow-sm sm:p-8">
                <h3 className="text-lg font-semibold text-[#0A66C2]">Dokumen Pendukung (Opsional)</h3>
                <p className="mt-1 text-sm text-[#667085]">
                    Tambahkan hingga 2 file PDF (maks 2MB per file). Pelamar hanya melihat 3 halaman pertama.
                </p>
                <div className="mt-6 flex flex-wrap gap-4">
                    {formData.supportingDocuments.map((file, idx) => (
                        <div
                            key={idx}
                            className="relative flex h-36 w-36 flex-col items-center justify-center gap-3 rounded-2xl border border-[#e5e7eb] bg-[#f9fafb] p-4 text-center transition-colors hover:border-[#d1d5db]"
                        >
                            <svg className="h-8 w-8 text-[#9ca3af]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                            </svg>
                            <span className="line-clamp-2 text-xs font-medium text-[#374151]">{file.name}</span>
                            <button
                                type="button"
                                onClick={() =>
                                    updateFormData({
                                        supportingDocuments: formData.supportingDocuments.filter(
                                            (_, i) => i !== idx
                                        ),
                                    })
                                }
                                className="cursor-pointer absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-[#4b5563] shadow-sm transition-all hover:bg-red-50 hover:text-red-600"
                            >
                                <TrashIcon />
                            </button>
                        </div>
                    ))}
                    {formData.supportingDocuments.length < 2 && (
                        <UploadBox onClick={() => docInputRef.current?.click()} />
                    )}
                </div>
                <input
                    ref={docInputRef}
                    type="file"
                    accept="application/pdf"
                    multiple
                    hidden
                    onChange={(e) => handleDocsSelected(e.target.files)}
                />
            </section>
        </div>
    );
}