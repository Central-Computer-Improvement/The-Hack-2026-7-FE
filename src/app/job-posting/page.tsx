"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import StepIndicator from "@/components/job-posting/StepIndicator";
import Step1ProjectSummary from "@/components/job-posting/steps/Step1ProjectSummary";
import Step2Requirements from "@/components/job-posting/steps/Step2Requirements";
import Step3Gallery from "@/components/job-posting/steps/Step3Gallery";
import JobPostingPreview from "@/components/job-posting/JobPostingPreview";
import { createEmptyJobPostingForm, JobPostingFormData } from "@/types/jobPosting";
import { submitJobPosting } from "@/lib/api/jobPostings";
import { getStoredUser, type AuthUser } from "@/lib/api";
import { inter, plusJakartaSans } from "@/lib/fonts";

type Step = 1 | 2 | 3;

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
    const [step, setStep] = useState<Step>(1);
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

    async function handleSaveExit() {
        setIsSubmitting(true);
        setError(null);
        try {
            await submitJobPosting(formData);
            // Nothing on this page reads the posting back yet (no "my postings"
            // list), so land somewhere that visibly reflects it was created.
            router.push("/manajemen-lowongan");
        } catch (err) {
            setError("Gagal menyimpan lowongan. Coba lagi nanti.");
        } finally {
            setIsSubmitting(false);
        }
    }

    if (!isMounted || !user) {
        return null;
    }

    if (showPreview) {
        return (
            <main
                className={`${inter.variable} ${plusJakartaSans.variable} min-h-screen bg-white font-[family-name:var(--font-inter)]`}
            >
                <Navbar user={{ name: user.name }} notificationCount={0} />
                <div className="px-4 py-8 sm:px-6">
                    <JobPostingPreview formData={formData} onClose={() => setShowPreview(false)} />
                </div>
            </main>
        );
    }

    return (
        <main
            className={`${inter.variable} ${plusJakartaSans.variable} min-h-screen bg-white font-[family-name:var(--font-inter)]`}
        >
            <Navbar user={{ name: user.name }} notificationCount={0} />

            <div className="px-4 sm:px-6">
                <StepIndicator currentStep={step} />

                <div className="mx-auto mb-8 flex max-w-5xl justify-end">
                    <button
                        type="button"
                        onClick={() => setShowPreview(true)}
                        className="flex cursor-pointer items-center gap-2 rounded-full border border-[#e5e7eb] bg-white px-5 py-2.5 text-sm font-semibold text-[#374151] shadow-sm transition-colors hover:bg-[#f9fafb] hover:text-[#0A66C2]"
                    >
                        Pratinjau Projek
                    </button>
                </div>

                {step === 1 && <Step1ProjectSummary formData={formData} updateFormData={updateFormData} />}
                {step === 2 && <Step2Requirements formData={formData} updateFormData={updateFormData} />}
                {step === 3 && <Step3Gallery formData={formData} updateFormData={updateFormData} />}

                {error && (
                    <p className="mx-auto max-w-5xl pb-4 text-sm font-medium text-red-500">{error}</p>
                )}

                <div className="mx-auto flex max-w-5xl items-center justify-between border-t border-[#f3f4f6] pt-8 pb-16">
                    {step > 1 ? (
                        <button
                            type="button"
                            onClick={() => setStep((s) => (s - 1) as Step)}
                            className="cursor-pointer rounded-full border border-[#d1d5db] bg-white px-8 py-3 text-sm font-semibold text-[#374151] transition-colors hover:bg-[#f9fafb]"
                        >
                            Kembali
                        </button>
                    ) : (
                        <button
                            type="button"
                            onClick={() => router.back()}
                            className="cursor-pointer rounded-full border border-[#d1d5db] bg-white px-8 py-3 text-sm font-semibold text-[#374151] transition-colors hover:bg-[#f9fafb]"
                        >
                            Batalkan
                        </button>
                    )}

                    {step < 3 ? (
                        <button
                            type="button"
                            onClick={() => setStep((s) => (s + 1) as Step)}
                            className="cursor-pointer rounded-full bg-[#0A66C2] px-8 py-3 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#0a5cad] hover:shadow-lg"
                        >
                            Simpan & Lanjut
                        </button>
                    ) : (
                        <button
                            type="button"
                            onClick={handleSaveExit}
                            disabled={isSubmitting}
                            className="cursor-pointer rounded-full bg-[#0A66C2] px-8 py-3 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#0a5cad] hover:shadow-lg disabled:opacity-50 disabled:hover:shadow-md"
                        >
                            {isSubmitting ? "Menyimpan..." : "Simpan & Keluar"}
                        </button>
                    )}
                </div>
            </div>
        </main>
    );
}