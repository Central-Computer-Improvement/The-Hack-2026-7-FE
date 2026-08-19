"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import CategoryFilterBar from "@/components/layout/CategoryFilterBar";
import { inter, plusJakartaSans } from "@/lib/fonts";
import { getStoredUser, type AuthUser } from "@/lib/api";

// Dummy riwayat lamaran — belum ada endpoint riwayat-lamaran di backend,
// swap for real data once it exists (sama pola dengan JOB_LISTINGS dkk).
const applicationsData = [
  {
    id: 1,
    company: "PT Telkomsel",
  },
  {
    id: 2,
    company: "PT Jaya Abadi",
  },
];

function subscribeToSession() {
  return () => {};
}

function getServerSnapshot(): AuthUser | null {
  return null;
}

export default function RiwayatLamaranPage() {
  const router = useRouter();
  const user = useSyncExternalStore(subscribeToSession, getStoredUser, getServerSnapshot);
  const [isMounted, setIsMounted] = useState(false);
  const [applications, setApplications] = useState(applicationsData);

  useEffect(() => {
    const timer = setTimeout(() => setIsMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isMounted && !user) {
      router.replace("/login");
    }
  }, [isMounted, user, router]);

  function handleMarkLatest(id: number) {
    console.log("Mark as latest:", id);
    // TODO: connect to API
  }

  function handleDelete(id: number) {
    setApplications((prev) => prev.filter((app) => app.id !== id));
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

      {/* ===== KONTEN UTAMA ===== */}
      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="rounded-3xl bg-gradient-to-r from-[#3CD8FF] via-[#2FBAEF] to-[#0A66C2] p-6">
          <div className="rounded-3xl bg-white p-8 md:p-12">
            {/* Title badge */}
            <div className="mb-8 flex justify-center">
              <div className="rounded-full bg-gradient-to-r from-[#0C7FF2] to-[#3CD8FF] px-8 py-3 text-center">
                <h1 className="font-[family-name:var(--font-plus-jakarta)] text-xl font-semibold text-white">
                  Riwayat Lamaran
                </h1>
              </div>
            </div>

            {/* Subtitle */}
            <h2 className="mb-8 text-xl font-bold text-[#12161c]">Semua Terbaru</h2>

            {/* Applications list */}
            <div className="space-y-4">
              {applications.length > 0 ? (
                applications.map((app) => (
                  <div
                    key={app.id}
                    className="flex items-center justify-between rounded-2xl bg-[#f3f4f6] px-8 py-5 transition-shadow hover:shadow-md"
                  >
                    {/* Left: Icon & Company name */}
                    <div className="flex items-center gap-6">
                      {/* Envelope icon */}
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#0A66C2] text-xl">
                        ✉️
                      </div>

                      {/* Company name */}
                      <h3 className="text-lg font-semibold text-[#12161c]">{app.company}</h3>
                    </div>

                    {/* Right: Buttons */}
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => handleMarkLatest(app.id)}
                        className="rounded-full bg-gradient-to-r from-[#0A66C2] to-[#0078F0] px-6 py-2 text-sm font-semibold text-white transition-all hover:scale-105 hover:shadow-lg active:scale-95"
                      >
                        Terbaru
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(app.id)}
                        className="rounded-full bg-gradient-to-r from-red-500 to-red-600 px-6 py-2 text-sm font-semibold text-white transition-all hover:scale-105 hover:shadow-lg active:scale-95"
                      >
                        Hapus
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <span className="mb-4 text-5xl">📭</span>
                  <p className="text-lg text-[#9ca3af]">Belum ada riwayat lamaran</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
