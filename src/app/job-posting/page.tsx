"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import CategoryFilterBar from "@/components/layout/CategoryFilterBar";
import JobPostingPreview from "@/components/job-posting/JobPostingPreview";
import {
    createEmptyJobPostingForm,
    validateJobPostingForm,
    EMPLOYMENT_TYPES,
    type EmploymentType,
    type JobPostingFormData,
} from "@/types/jobPosting";
import { EMPLOYMENT_TYPE_LABEL } from "@/types/application";
import { createJobPosting } from "@/lib/api/jobPostings";
import { getStoredUser, type AuthUser } from "@/lib/api";
import { inter, plusJakartaSans } from "@/lib/fonts";

function subscribeToSession() {
    return () => {};
}

function getServerSnapshot(): AuthUser | null {
    return null;
}

export default function JobPostingPage() {
    const router = useRouter();
    const user = useSyncExternalStore(subscribeToSession, getStoredUser, getServerSnapshot);
    const [isMounted, setIsMounted] = useState(false);
    const [formData, setFormData] = useState<JobPostingFormData>(createEmptyJobPostingForm());
    const [showPreview, setShowPreview] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const timer = setTimeout(() => setIsMounted(true), 0);
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        if (isMounted && !user) {
            router.replace("/login");
        }
    }, [isMounted, user, router]);

    function updateFormData(patch: Partial<JobPostingFormData>) {
        setFormData((prev) => ({ ...prev, ...patch }));
    }

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (!user?.company_id) return;

        const validationError = validateJobPostingForm(formData);
        if (validationError) {
            setError(validationError);
            return;
        }

        setIsSubmitting(true);
        setError(null);
        try {
            await createJobPosting({
                company_id: user.company_id,
                title: formData.title.trim(),
                description: formData.description.trim(),
                location: formData.location.trim(),
                salary: Number(formData.salary),
                employment_type: formData.employmentType as EmploymentType,
                closing_date: formData.closingDate,
            });
            router.push("/manajemen-lowongan");
        } catch (err) {
            setError(err instanceof Error ? err.message : "Gagal menyimpan lowongan. Coba lagi nanti.");
        } finally {
            setIsSubmitting(false);
        }
    }

    if (!isMounted || !user) {
        return null;
    }

    const pageClass = `${inter.variable} ${plusJakartaSans.variable} min-h-screen bg-[#f9fafb] font-[family-name:var(--font-inter)]`;

    // Only company accounts can post. The backend requires a valid company_id
    // and `register` always creates an applicant, so say so plainly instead of
    // letting someone fill in the whole form and hit a 422 at the end.
    if (!user.company_id) {
        return (
            <div className={pageClass}>
                <Navbar user={{ name: user.name }} notificationCount={0} />
                <CategoryFilterBar />
                <main className="mx-auto flex w-full max-w-[720px] flex-col items-center gap-3 px-4 py-24 text-center">
                    <span className="text-4xl">🏢</span>
                    <h1 className="font-[family-name:var(--font-plus-jakarta)] text-[22px] font-bold text-[#12161c]">
                        Akun kamu belum terhubung ke perusahaan
                    </h1>
                    <p className="max-w-[440px] text-[14px] text-[#667085]">
                        Hanya akun perusahaan yang bisa memasang lowongan. Hubungi admin untuk menautkan akunmu ke
                        sebuah perusahaan terlebih dahulu.
                    </p>
                    <Link
                        href="/manajemen-lowongan"
                        className="mt-2 text-[14px] font-semibold text-[#0C7FF2] no-underline hover:text-[#0a6cd1]"
                    >
                        ← Kembali ke daftar lowongan
                    </Link>
                </main>
            </div>
        );
    }

    if (showPreview) {
        return (
            <div className={pageClass}>
                <Navbar user={{ name: user.name }} notificationCount={0} />
                <CategoryFilterBar />
                <div className="px-4 py-8 sm:px-6">
                    <JobPostingPreview formData={formData} onClose={() => setShowPreview(false)} />
                </div>
            </div>
        );
    }

    const inputClass =
        "w-full rounded-xl border border-[#e5e7eb] bg-[#f9fafb] px-4 py-3 text-sm text-[#12161c] outline-none transition-all placeholder:text-[#9ca3af] focus:border-[#0C7FF2] focus:bg-white focus:ring-2 focus:ring-[#0C7FF2]/20";

    return (
        <div className={pageClass}>
            <Navbar user={{ name: user.name }} notificationCount={0} />
            <CategoryFilterBar />

            <main className="mx-auto w-full max-w-3xl px-4 pt-8 pb-16 sm:px-6">
                <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h1 className="font-[family-name:var(--font-plus-jakarta)] text-[28px] font-bold text-[#0A66C2]">
                            Buat Lowongan
                        </h1>
                        <p className="mt-1 text-[14px] text-[#667085]">
                            Lengkapi detail pekerjaan agar mudah ditemukan pelamar.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={() => setShowPreview(true)}
                        className="flex shrink-0 cursor-pointer items-center gap-2 rounded-full border border-[#e5e7eb] bg-white px-5 py-2.5 text-sm font-semibold text-[#374151] shadow-sm transition-colors hover:bg-[#f9fafb] hover:text-[#0A66C2]"
                    >
                        Pratinjau
                    </button>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-6 rounded-2xl border border-[#e5e7eb] bg-white p-6 shadow-sm sm:p-8"
                >
                    <div>
                        <label htmlFor="title" className="text-sm font-semibold text-[#0A66C2]">
                            Judul Lowongan
                        </label>
                        <p className="mt-1 mb-3 text-sm text-[#667085]">
                            Gunakan judul yang jelas dan spesifik agar mudah ditemukan pelamar.
                        </p>
                        <input
                            id="title"
                            value={formData.title}
                            onChange={(e) => updateFormData({ title: e.target.value })}
                            placeholder="Contoh: Senior UI/UX Designer"
                            maxLength={150}
                            className={inputClass}
                        />
                        <p className="mt-2 text-right text-xs font-medium text-[#9ca3af]">
                            {formData.title.length}/150 karakter
                        </p>
                    </div>

                    <div>
                        <label htmlFor="description" className="text-sm font-semibold text-[#0A66C2]">
                            Deskripsi Pekerjaan
                        </label>
                        <p className="mt-1 mb-3 text-sm text-[#667085]">
                            Jelaskan tanggung jawab, kualifikasi, dan keuntungan yang ditawarkan.
                        </p>
                        <textarea
                            id="description"
                            value={formData.description}
                            onChange={(e) => updateFormData({ description: e.target.value })}
                            rows={7}
                            placeholder="Tuliskan detail pekerjaan, persyaratan, dan benefit di sini..."
                            className={`${inputClass} resize-none`}
                        />
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                        <div>
                            <label htmlFor="location" className="text-sm font-semibold text-[#0A66C2]">
                                Lokasi
                            </label>
                            <p className="mt-1 mb-3 text-sm text-[#667085]">Kota atau &quot;Remote&quot;.</p>
                            <input
                                id="location"
                                value={formData.location}
                                onChange={(e) => updateFormData({ location: e.target.value })}
                                placeholder="Contoh: Bandung"
                                maxLength={150}
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label htmlFor="closingDate" className="text-sm font-semibold text-[#0A66C2]">
                                Tanggal Penutupan
                            </label>
                            <p className="mt-1 mb-3 text-sm text-[#667085]">Batas akhir pelamar bisa mendaftar.</p>
                            <input
                                id="closingDate"
                                type="date"
                                value={formData.closingDate}
                                onChange={(e) => updateFormData({ closingDate: e.target.value })}
                                className={inputClass}
                            />
                        </div>
                    </div>

                    <div>
                        <label htmlFor="salary" className="text-sm font-semibold text-[#0A66C2]">
                            Gaji Pokok (IDR)
                        </label>
                        <p className="mt-1 mb-3 text-sm text-[#667085]">
                            Isi angka saja, tanpa titik. Contoh: 4500000
                        </p>
                        <input
                            id="salary"
                            value={formData.salary}
                            onChange={(e) => updateFormData({ salary: e.target.value.replace(/[^\d]/g, "") })}
                            placeholder="0"
                            inputMode="numeric"
                            className={`${inputClass} max-w-xs`}
                        />
                    </div>

                    <div>
                        <span className="text-sm font-semibold text-[#0A66C2]">Tipe Pekerjaan</span>
                        <p className="mt-1 mb-3 text-sm text-[#667085]">Pilih salah satu.</p>
                        <div className="flex flex-wrap gap-2.5">
                            {EMPLOYMENT_TYPES.map((type) => {
                                const isActive = formData.employmentType === type;
                                return (
                                    <button
                                        key={type}
                                        type="button"
                                        onClick={() => updateFormData({ employmentType: isActive ? null : type })}
                                        className={`rounded-full px-5 py-2.5 text-[13.5px] font-semibold transition-colors ${
                                            isActive
                                                ? "bg-gradient-to-r from-[#0C7FF2] to-[#3CD8FF] text-white shadow-sm"
                                                : "border border-[#e5e7eb] bg-white text-[#374151] hover:border-[#0C7FF2]/40"
                                        }`}
                                    >
                                        {EMPLOYMENT_TYPE_LABEL[type]}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {error ? (
                        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600">{error}</p>
                    ) : null}

                    <div className="flex items-center justify-between border-t border-[#f3f4f6] pt-6">
                        <button
                            type="button"
                            onClick={() => router.back()}
                            className="cursor-pointer rounded-full border border-[#d1d5db] bg-white px-8 py-3 text-sm font-semibold text-[#374151] transition-colors hover:bg-[#f9fafb]"
                        >
                            Batalkan
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="cursor-pointer rounded-full bg-gradient-to-r from-[#0A66C2] to-[#0078F0] px-8 py-3 text-sm font-semibold text-white shadow-md transition-all hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {isSubmitting ? "Menyimpan..." : "Pasang Lowongan"}
                        </button>
                    </div>
                </form>
            </main>
        </div>
    );
}
