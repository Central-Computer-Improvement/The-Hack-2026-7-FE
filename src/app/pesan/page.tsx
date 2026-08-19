"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import CategoryFilterBar from "@/components/layout/CategoryFilterBar";
import { inter, plusJakartaSans } from "@/lib/fonts";
import { getStoredUser, type AuthUser } from "@/lib/api";
import { getApplications } from "@/lib/api/applications";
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

const STATUS_STYLE: Record<ApplicationStatus, string> = {
  Pending: "bg-[#f3f4f6] text-[#667085]",
  Reviewed: "bg-[#e0f2fe] text-[#0A66C2]",
  Interview: "bg-[#e0f2fe] text-[#0C7FF2]",
  Accepted: "bg-emerald-50 text-emerald-700",
  Rejected: "bg-red-50 text-red-600",
};

/** What the company is expected to do next, phrased from the applicant's side. */
const STATUS_EXPLAINER: Record<ApplicationStatus, string> = {
  Pending: "Lamaranmu sudah masuk dan sedang menunggu ditinjau perusahaan.",
  Reviewed: "Perusahaan sudah membaca lamaranmu. Tunggu kabar berikutnya.",
  Interview: "Kamu diundang ke tahap wawancara. Perusahaan akan menghubungi lewat email.",
  Accepted: "Selamat, lamaranmu diterima!",
  Rejected: "Lamaran ini belum berhasil. Jangan berhenti, masih banyak lowongan lain.",
};

type ThreadEvent = { at: string; heading: string; body: string; kind: "sent" | "status" };

/**
 * Builds the correspondence for one application out of the fields that
 * actually exist. There is no messages table — `applications.message` holds
 * the cover letter the applicant sent, and `status`/`updated_at` record what
 * the company did with it. Nothing here is invented.
 */
function buildThread(app: Application): ThreadEvent[] {
  const events: ThreadEvent[] = [
    {
      at: app.applied_date,
      kind: "sent",
      heading: "Kamu mengirim lamaran",
      body: app.message?.trim() || "Lamaran dikirim tanpa pesan pengantar.",
    },
  ];

  // The backend doesn't keep a status history, so only the current status is
  // knowable — dated by when the row last changed.
  if (app.status !== "Pending") {
    events.push({
      at: app.updated_at,
      kind: "status",
      heading: `Status berubah menjadi ${APPLICATION_STATUS_LABEL[app.status]}`,
      body: STATUS_EXPLAINER[app.status],
    });
  }

  return events;
}

function formatDateTime(iso: string) {
  return new Date(iso).toLocaleString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function initialsOf(name: string) {
  return name
    .split(" ")
    .map((word) => word[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function PesanPage() {
  const router = useRouter();
  const user = useSyncExternalStore(subscribeToSession, getStoredUser, getServerSnapshot);
  const [isMounted, setIsMounted] = useState(false);
  const [applications, setApplications] = useState<Application[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);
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

  useEffect(() => {
    if (!isMounted || !user) return;
    let cancelled = false;

    getApplications()
      .then((data) => {
        if (cancelled) return;
        const sorted = [...data].sort(
          (a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime(),
        );
        setApplications(sorted);
        setSelectedId(sorted[0]?.id ?? null);
      })
      .catch(() => {
        if (!cancelled) setError("Gagal memuat pesan. Pastikan server backend berjalan.");
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [isMounted, user]);

  const selected = useMemo(
    () => applications.find((app) => app.id === selectedId) ?? null,
    [applications, selectedId],
  );

  if (!isMounted || !user) {
    return null;
  }

  const companyName = (app: Application) => app.job_posting?.company?.company_name ?? "Perusahaan";

  return (
    <div
      className={`${inter.variable} ${plusJakartaSans.variable} flex min-h-screen flex-col bg-[#f9fafb] font-[family-name:var(--font-inter)]`}
    >
      <Navbar user={{ name: user.name }} notificationCount={0} />
      <CategoryFilterBar />

      <main className="mx-auto flex w-full max-w-[1200px] flex-1 flex-col gap-5 px-4 pt-8 pb-12 sm:px-6 lg:px-[60px]">
        <div>
          <h1 className="font-[family-name:var(--font-plus-jakarta)] text-[26px] font-bold text-[#0A66C2]">Pesan</h1>
          <p className="mt-1 text-[14px] text-[#667085]">
            Korespondensi setiap lamaran yang kamu kirim — pesan pengantarmu dan perkembangan statusnya.
          </p>
        </div>

        {error ? (
          <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600">{error}</p>
        ) : null}

        {isLoading ? (
          <div className="grid gap-5 lg:grid-cols-[340px_1fr]">
            <div className="h-[420px] animate-pulse rounded-2xl bg-[#f3f4f6]" />
            <div className="h-[420px] animate-pulse rounded-2xl bg-[#f3f4f6]" />
          </div>
        ) : applications.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-[#e0e0e0] bg-white py-20 text-center">
            <span className="text-5xl">✉️</span>
            <p className="text-[15px] font-semibold text-[#374151]">Belum ada pesan</p>
            <p className="max-w-[380px] text-[13.5px] text-[#9ca3af]">
              Setiap kali kamu melamar sebuah lowongan, percakapannya akan muncul di sini.
            </p>
            <Link
              href="/manajemen-lowongan"
              className="mt-1 text-[14px] font-semibold text-[#0C7FF2] no-underline hover:text-[#0a6cd1]"
            >
              Cari lowongan sekarang →
            </Link>
          </div>
        ) : (
          <div className="grid gap-5 lg:grid-cols-[340px_1fr]">
            {/* ===== daftar percakapan ===== */}
            <aside className="h-fit overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white shadow-sm">
              <p className="border-b border-[#eef0f2] px-4 py-3 text-[12px] font-semibold tracking-wide text-[#667085] uppercase">
                {applications.length} percakapan
              </p>
              <ul className="max-h-[540px] overflow-y-auto">
                {applications.map((app) => {
                  const isActive = app.id === selectedId;
                  const thread = buildThread(app);
                  const latest = thread[thread.length - 1];
                  return (
                    <li key={app.id}>
                      <button
                        type="button"
                        onClick={() => setSelectedId(app.id)}
                        className={`flex w-full items-start gap-3 border-b border-[#f3f4f6] px-4 py-3.5 text-left transition-colors last:border-b-0 ${
                          isActive ? "bg-[#f0f9ff]" : "hover:bg-[#f9fafb]"
                        }`}
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#0C7FF2] to-[#3CD8FF] text-[13px] font-bold text-white">
                          {initialsOf(companyName(app))}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex items-baseline justify-between gap-2">
                            <span className="truncate text-[14px] font-semibold text-[#12161c]">
                              {companyName(app)}
                            </span>
                            <span
                              className={`shrink-0 rounded-full px-2 py-0.5 text-[10.5px] font-semibold ${STATUS_STYLE[app.status]}`}
                            >
                              {APPLICATION_STATUS_LABEL[app.status]}
                            </span>
                          </span>
                          <span className="mt-0.5 block truncate text-[12.5px] text-[#0A66C2]">
                            {app.job_posting?.title ?? "Lowongan tidak tersedia"}
                          </span>
                          <span className="mt-0.5 block truncate text-[12px] text-[#9ca3af]">{latest.heading}</span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </aside>

            {/* ===== isi percakapan ===== */}
            <section className="flex flex-col overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white shadow-sm">
              {selected ? (
                <>
                  <header className="flex flex-wrap items-start justify-between gap-3 border-b border-[#eef0f2] px-6 py-4">
                    <div className="min-w-0">
                      <h2 className="truncate font-[family-name:var(--font-plus-jakarta)] text-[18px] font-bold text-[#12161c]">
                        {selected.job_posting?.title ?? "Lowongan tidak tersedia"}
                      </h2>
                      <p className="mt-0.5 truncate text-[13px] text-[#667085]">
                        {companyName(selected)}
                        {selected.job_posting
                          ? ` · ${EMPLOYMENT_TYPE_LABEL[selected.job_posting.employment_type]}`
                          : ""}
                        {selected.job_posting?.location ? ` · ${selected.job_posting.location}` : ""}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold ${STATUS_STYLE[selected.status]}`}
                    >
                      {APPLICATION_STATUS_LABEL[selected.status]}
                    </span>
                  </header>

                  <div className="flex flex-1 flex-col gap-5 px-6 py-6">
                    {buildThread(selected).map((event, i) => (
                      <article key={i} className="flex gap-3.5">
                        <div className="flex flex-col items-center">
                          <span
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[13px] ${
                              event.kind === "sent"
                                ? "bg-[#0A66C2] text-white"
                                : "bg-[#e0f2fe] text-[#0A66C2]"
                            }`}
                          >
                            {event.kind === "sent" ? "✎" : "●"}
                          </span>
                          {i < buildThread(selected).length - 1 ? (
                            <span className="mt-1 w-px flex-1 bg-[#e5e7eb]" />
                          ) : null}
                        </div>
                        <div className="min-w-0 flex-1 pb-1">
                          <p className="text-[14px] font-semibold text-[#12161c]">{event.heading}</p>
                          <p className="mt-0.5 text-[12px] text-[#9ca3af]">{formatDateTime(event.at)}</p>
                          <p className="mt-2 rounded-xl bg-[#f9fafb] px-4 py-3 text-[13.5px] leading-relaxed text-[#374151] ring-1 ring-[#eef0f2]">
                            {event.body}
                          </p>
                        </div>
                      </article>
                    ))}
                  </div>

                  <footer className="border-t border-[#eef0f2] bg-[#f9fafb] px-6 py-4">
                    <p className="text-[12.5px] text-[#667085]">
                      Balasan langsung ke perusahaan belum tersedia — komunikasi lanjutan dilakukan lewat email
                      yang tercantum di lowongan.
                    </p>
                  </footer>
                </>
              ) : null}
            </section>
          </div>
        )}
      </main>
    </div>
  );
}
