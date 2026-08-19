"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import CategoryFilterBar from "@/components/layout/CategoryFilterBar";
import { inter, plusJakartaSans } from "@/lib/fonts";
import { getStoredUser, type AuthUser } from "@/lib/api";
import { deleteApplication, getApplications } from "@/lib/api/applications";
import {
  APPLICATION_STATUS_LABEL,
  EMPLOYMENT_TYPE_LABEL,
  type Application,
  type ApplicationStatus,
} from "@/types/application";

function subscribeToSession() {
  return () => {};
}

function getServerSnapshot(): AuthUser | null {
  return null;
}

/** Status pill colours — accepted/rejected read as outcomes, the rest as in-progress. */
const STATUS_STYLE: Record<ApplicationStatus, string> = {
  Pending: "bg-[#f3f4f6] text-[#667085]",
  Reviewed: "bg-[#e0f2fe] text-[#0A66C2]",
  Interview: "bg-[#e0f2fe] text-[#0C7FF2]",
  Accepted: "bg-emerald-50 text-emerald-700",
  Rejected: "bg-red-50 text-red-600",
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
}

export default function RiwayatLamaranPage() {
  const router = useRouter();
  const user = useSyncExternalStore(subscribeToSession, getStoredUser, getServerSnapshot);
  const [isMounted, setIsMounted] = useState(false);
  const [applications, setApplications] = useState<Application[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isMounted && !user) {
      router.replace("/login");
    }
  }, [isMounted, user, router]);

  useEffect(() => {
    if (!isMounted || !user) return;
    let cancelled = false;

    getApplications()
      .then((data) => {
        if (!cancelled) setApplications(data);
      })
      .catch(() => {
        if (!cancelled) setError("Gagal memuat riwayat lamaran. Coba lagi nanti.");
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [isMounted, user]);

  async function handleDelete(id: number) {
    setDeletingId(id);
    try {
      await deleteApplication(id);
      setApplications((prev) => prev.filter((app) => app.id !== id));
    } catch {
      setError("Gagal menghapus lamaran. Coba lagi nanti.");
    } finally {
      setDeletingId(null);
    }
  }

  if (!isMounted || !user) {
    return null;
  }

  return (
    <div
      className={`${inter.variable} ${plusJakartaSans.variable} min-h-screen bg-[#f9fafb] font-[family-name:var(--font-inter)]`}
    >
      <Navbar user={{ name: user.name }} notificationCount={0} />
      <CategoryFilterBar />

      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="rounded-3xl bg-gradient-to-r from-[#3CD8FF] via-[#2FBAEF] to-[#0A66C2] p-6">
          <div className="rounded-3xl bg-white p-8 md:p-12">
            <div className="mb-8 flex justify-center">
              <div className="rounded-full bg-gradient-to-r from-[#0C7FF2] to-[#3CD8FF] px-8 py-3 text-center">
                <h1 className="font-[family-name:var(--font-plus-jakarta)] text-xl font-semibold text-white">
                  Riwayat Lamaran
                </h1>
              </div>
            </div>

            <h2 className="mb-8 text-xl font-bold text-[#12161c]">Semua Lamaran</h2>

            {error ? (
              <p className="mb-6 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600">{error}</p>
            ) : null}

            {isLoading ? (
              <div className="flex flex-col gap-4">
                {[...Array(2)].map((_, i) => (
                  <div key={i} className="h-24 animate-pulse rounded-2xl bg-[#f3f4f6]" />
                ))}
              </div>
            ) : applications.length > 0 ? (
              <div className="space-y-4">
                {applications.map((app) => (
                  <div
                    key={app.id}
                    className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#f9fafb] px-6 py-5 ring-1 ring-[#e5e7eb] transition-shadow hover:shadow-md sm:px-8"
                  >
                    <div className="flex min-w-0 items-center gap-5">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#0A66C2] text-xl">
                        ✉️
                      </div>

                      <div className="min-w-0">
                        <h3 className="truncate text-lg font-semibold text-[#12161c]">
                          {app.job_posting?.title ?? "Lowongan tidak tersedia"}
                        </h3>
                        <p className="mt-0.5 truncate text-[13px] text-[#667085]">
                          {app.job_posting?.company?.company_name ?? "—"}
                          {app.job_posting ? ` · ${EMPLOYMENT_TYPE_LABEL[app.job_posting.employment_type]}` : ""}
                          {app.job_posting?.location ? ` · ${app.job_posting.location}` : ""}
                        </p>
                        <p className="mt-1 text-[12px] text-[#9ca3af]">Dilamar pada {formatDate(app.applied_date)}</p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-3">
                      <span
                        className={`rounded-full px-4 py-1.5 text-[12.5px] font-semibold ${STATUS_STYLE[app.status]}`}
                      >
                        {APPLICATION_STATUS_LABEL[app.status]}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleDelete(app.id)}
                        disabled={deletingId === app.id}
                        className="rounded-full bg-gradient-to-r from-red-500 to-red-600 px-6 py-2 text-sm font-semibold text-white transition-all hover:scale-105 hover:shadow-lg active:scale-95 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:scale-100"
                      >
                        {deletingId === app.id ? "Menghapus..." : "Hapus"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
                <span className="text-5xl">📭</span>
                <p className="text-lg text-[#9ca3af]">Belum ada riwayat lamaran</p>
                <Link
                  href="/manajemen-lowongan"
                  className="text-[14px] font-semibold text-[#0C7FF2] no-underline hover:text-[#0a6cd1]"
                >
                  Cari lowongan sekarang →
                </Link>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
