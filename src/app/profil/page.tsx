"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import CategoryFilterBar from "@/components/layout/CategoryFilterBar";
import ProfileAvatar from "@/components/layout/ProfileAvatar";
import { inter, plusJakartaSans } from "@/lib/fonts";
import { getStoredUser, type AuthUser } from "@/lib/api";

type ProfileField = { label: string; name: string; type?: string };

// Field-field form Informasi Pribadi, di-render lewat .map().
const personalFields: ProfileField[] = [
  { label: "Nama depan", name: "firstName" },
  { label: "Nama Belakang", name: "lastName" },
  { label: "Tanggal Lahir", name: "birthDate", type: "date" },
  { label: "Alamat", name: "address" },
  { label: "No Telepon", name: "phone" },
  { label: "Email", name: "email", type: "email" },
  { label: "Sosial Media", name: "socialMedia" },
  { label: "Pendidikan Terakhir", name: "education" },
];

// Field untuk form Dokumen (riwayat kegiatan/prestasi).
const documentFields: ProfileField[] = [
  { label: "Nama Kegiatan", name: "activityName" },
  { label: "Tingkat", name: "level" },
  { label: "Tahun", name: "year" },
  { label: "Penyelenggara", name: "organizer" },
  { label: "Peringkat", name: "rank" },
  { label: "Lokasi", name: "location" },
];

function subscribeToSession() {
  return () => {};
}

function getServerSnapshot(): AuthUser | null {
  return null;
}

/** Seeds the form with whatever the account already has (phone/email/education
 * come straight from the session) instead of leaving it blank or fake. */
function buildInitialFormData(user: AuthUser): Record<string, string> {
  return {
    email: user.email ?? "",
    phone: user.phone ?? "",
    education: user.education ?? "",
  };
}

export default function ProfilePage() {
  const router = useRouter();
  const user = useSyncExternalStore(subscribeToSession, getStoredUser, getServerSnapshot);
  const [isMounted, setIsMounted] = useState(false);
  const [activeTab, setActiveTab] = useState<"informasi" | "dokumen">("informasi");
  // Lazily seeded from the session — safe even though it reads `user` because
  // this page renders `null` until `isMounted` flips true below, so the
  // mismatched server/client value never actually reaches the DOM.
  const [formData, setFormData] = useState<Record<string, string>>(() =>
    user ? buildInitialFormData(user) : {},
  );

  useEffect(() => {
    const timer = setTimeout(() => setIsMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isMounted && !user) {
      router.replace("/login");
    }
  }, [isMounted, user, router]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    console.log("Data yang dikirim:", formData);
    // TODO: sambungkan ke API update profil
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
        <div className="rounded-3xl bg-gradient-to-r from-[#3CD8FF] via-[#2FBAEF] to-[#0A66C2] p-2">
          <div className="grid grid-cols-1 gap-0 rounded-[1.4rem] bg-white md:grid-cols-[280px_1fr]">
            {/* ===== SIDEBAR KIRI ===== */}
            <div className="flex flex-col items-center gap-4 rounded-l-[1.4rem] bg-white p-8">
              <ProfileAvatar user={{ name: user.name }} href="/profil" size={128} />
              <h2 className="font-[family-name:var(--font-plus-jakarta)] text-xl font-bold text-[#12161c]">
                {user.name}
              </h2>

              <Link
                href="/riwayat-lamaran"
                className="w-full rounded-xl border border-[#e0e0e0] py-2.5 text-center text-sm font-medium text-[#374151] transition-colors hover:bg-[#f3f4f6]"
              >
                Riwayat Lamaran
              </Link>
              <button
                type="button"
                disabled
                title="Belum tersedia"
                className="w-full cursor-not-allowed rounded-xl border border-[#e0e0e0] py-2.5 text-sm font-medium text-[#9ca3af]"
              >
                Status Lamaran
              </button>
            </div>

            {/* ===== KONTEN KANAN ===== */}
            <div className="rounded-r-[1.4rem] bg-[#f9fafb] p-8">
              {/* Tabs */}
              <div className="mb-8 flex gap-4">
                <button
                  type="button"
                  onClick={() => setActiveTab("informasi")}
                  className={`rounded-full px-6 py-2.5 text-sm font-semibold transition-colors ${
                    activeTab === "informasi"
                      ? "bg-gradient-to-r from-[#0C7FF2] to-[#3CD8FF] text-white shadow"
                      : "bg-[#e5e7eb] text-[#6b7280]"
                  }`}
                >
                  Informasi Pribadi
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("dokumen")}
                  className={`rounded-full px-6 py-2.5 text-sm font-semibold transition-colors ${
                    activeTab === "dokumen"
                      ? "bg-gradient-to-r from-[#0C7FF2] to-[#3CD8FF] text-white shadow"
                      : "bg-[#e5e7eb] text-[#6b7280]"
                  }`}
                >
                  Dokumen
                </button>
              </div>

              {/* Form Informasi Pribadi */}
              {activeTab === "informasi" && (
                <form onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 gap-x-10 gap-y-6 md:grid-cols-2">
                    {personalFields.map((field) => (
                      <div key={field.name}>
                        <label htmlFor={field.name} className="mb-2 block text-sm font-semibold text-[#374151]">
                          {field.label}
                        </label>
                        <input
                          id={field.name}
                          name={field.name}
                          type={field.type || "text"}
                          value={formData[field.name] || ""}
                          onChange={handleChange}
                          className="w-full rounded-lg border border-[#e0e0e0] bg-white px-4 py-3 text-sm text-[#12161c] outline-none placeholder:text-[#9ca3af] focus:border-[#0C7FF2] focus:ring-2 focus:ring-[#0C7FF2]/20"
                        />
                      </div>
                    ))}
                  </div>

                  <div className="mt-10 flex justify-center">
                    <button
                      type="submit"
                      className="rounded-full bg-gradient-to-r from-[#0A66C2] to-[#0078F0] px-10 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                    >
                      Perbarui
                    </button>
                  </div>
                </form>
              )}

              {/* Form Dokumen (riwayat kegiatan/prestasi) */}
              {activeTab === "dokumen" && (
                <form onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 gap-x-10 gap-y-6 md:grid-cols-2">
                    {documentFields.map((field) => (
                      <div key={field.name}>
                        <label htmlFor={field.name} className="mb-2 block text-sm font-semibold text-[#374151]">
                          {field.label}
                        </label>
                        <input
                          id={field.name}
                          name={field.name}
                          type={field.type || "text"}
                          value={formData[field.name] || ""}
                          onChange={handleChange}
                          className="w-full rounded-lg border border-[#e0e0e0] bg-white px-4 py-3 text-sm text-[#12161c] outline-none placeholder:text-[#9ca3af] focus:border-[#0C7FF2] focus:ring-2 focus:ring-[#0C7FF2]/20"
                        />
                      </div>
                    ))}
                  </div>

                  <div className="mt-10 flex justify-center">
                    <button
                      type="submit"
                      className="rounded-full bg-gradient-to-r from-[#0A66C2] to-[#0078F0] px-10 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                    >
                      Unggah
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
