"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import CategoryFilterBar from "@/components/layout/CategoryFilterBar";
import ProfileAvatar from "@/components/layout/ProfileAvatar";
import { inter, plusJakartaSans } from "@/lib/fonts";
import { getStoredUser, type AuthUser } from "@/lib/api";
import { getProfile, updateProfile } from "@/lib/api/profile";

type ProfileField = { label: string; name: keyof FormState; type?: string; placeholder?: string };

/**
 * Only fields the backend actually stores (`ProfileController@update` accepts
 * name/phone/education/bio/skills). The form used to also ask for first/last
 * name, birth date, address and social media — none of which exist in the
 * schema, so everything typed there was silently discarded on save.
 */
type FormState = {
  name: string;
  phone: string;
  education: string;
  bio: string;
  skills: string;
};

const EMPTY_FORM: FormState = { name: "", phone: "", education: "", bio: "", skills: "" };

const personalFields: ProfileField[] = [
  { label: "Nama Lengkap", name: "name", placeholder: "Nama sesuai identitas" },
  { label: "No Telepon", name: "phone", placeholder: "08xxxxxxxxxx" },
  { label: "Pendidikan Terakhir", name: "education", placeholder: "Contoh: S1 Teknik Informatika" },
];

function subscribeToSession() {
  return () => {};
}

function getServerSnapshot(): AuthUser | null {
  return null;
}

export default function ProfilePage() {
  const router = useRouter();
  const user = useSyncExternalStore(subscribeToSession, getStoredUser, getServerSnapshot);
  const [isMounted, setIsMounted] = useState(false);
  const [activeTab, setActiveTab] = useState<"informasi" | "keahlian">("informasi");
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [savedAt, setSavedAt] = useState<number | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isMounted && !user) {
      router.replace("/login");
    }
  }, [isMounted, user, router]);

  // Load the authoritative profile from the backend rather than trusting the
  // cached login payload, which has no `skills` and may be stale.
  useEffect(() => {
    if (!isMounted || !user) return;
    let cancelled = false;

    getProfile()
      .then((profile) => {
        if (cancelled) return;
        setForm({
          name: profile.name ?? "",
          phone: profile.phone ?? "",
          education: profile.education ?? "",
          bio: profile.bio ?? "",
          skills: (profile.skills ?? []).map((s) => s.name).join(", "),
        });
      })
      .catch(() => {
        if (!cancelled) setError("Gagal memuat profil. Coba muat ulang halaman.");
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [isMounted, user]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSaving(true);
    setError(null);
    try {
      await updateProfile({
        name: form.name.trim(),
        phone: form.phone.trim() || null,
        education: form.education.trim() || null,
        bio: form.bio.trim() || null,
        skills: form.skills
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      });
      setSavedAt(Date.now());
    } catch {
      setError("Gagal menyimpan profil. Coba lagi nanti.");
    } finally {
      setIsSaving(false);
    }
  }

  if (!isMounted || !user) {
    return null;
  }

  const inputClass =
    "w-full rounded-lg border border-[#e0e0e0] bg-white px-4 py-3 text-sm text-[#12161c] outline-none placeholder:text-[#9ca3af] focus:border-[#0C7FF2] focus:ring-2 focus:ring-[#0C7FF2]/20";

  return (
    <div
      className={`${inter.variable} ${plusJakartaSans.variable} min-h-screen bg-[#f9fafb] font-[family-name:var(--font-inter)]`}
    >
      <Navbar user={{ name: user.name }} notificationCount={0} />
      <CategoryFilterBar />

      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="rounded-3xl bg-gradient-to-r from-[#3CD8FF] via-[#2FBAEF] to-[#0A66C2] p-2">
          <div className="grid grid-cols-1 gap-0 rounded-[1.4rem] bg-white md:grid-cols-[280px_1fr]">
            {/* ===== SIDEBAR KIRI ===== */}
            <div className="flex flex-col items-center gap-4 rounded-l-[1.4rem] bg-white p-8">
              <ProfileAvatar user={{ name: user.name }} href="/profil" size={128} />
              <h2 className="text-center font-[family-name:var(--font-plus-jakarta)] text-xl font-bold text-[#12161c]">
                {form.name || user.name}
              </h2>
              <p className="-mt-2 text-center text-[13px] text-[#667085]">{user.email}</p>

              <Link
                href="/riwayat-lamaran"
                className="w-full rounded-xl border border-[#e0e0e0] py-2.5 text-center text-sm font-medium text-[#374151] transition-colors hover:bg-[#f3f4f6]"
              >
                Riwayat Lamaran
              </Link>
              <Link
                href="/notifications"
                className="w-full rounded-xl border border-[#e0e0e0] py-2.5 text-center text-sm font-medium text-[#374151] transition-colors hover:bg-[#f3f4f6]"
              >
                Notifikasi
              </Link>
            </div>

            {/* ===== KONTEN KANAN ===== */}
            <div className="rounded-r-[1.4rem] bg-[#f9fafb] p-8">
              <div className="mb-8 flex gap-4">
                {(["informasi", "keahlian"] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`rounded-full px-6 py-2.5 text-sm font-semibold transition-colors ${
                      activeTab === tab
                        ? "bg-gradient-to-r from-[#0C7FF2] to-[#3CD8FF] text-white shadow"
                        : "bg-[#e5e7eb] text-[#6b7280]"
                    }`}
                  >
                    {tab === "informasi" ? "Informasi Pribadi" : "Keahlian & Bio"}
                  </button>
                ))}
              </div>

              {error ? (
                <p className="mb-6 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600">{error}</p>
              ) : null}

              {isLoading ? (
                <div className="flex flex-col gap-6">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="h-16 animate-pulse rounded-lg bg-[#f3f4f6]" />
                  ))}
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  {activeTab === "informasi" ? (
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
                            value={form[field.name]}
                            onChange={handleChange}
                            placeholder={field.placeholder}
                            className={inputClass}
                          />
                        </div>
                      ))}
                      <div>
                        <label htmlFor="email" className="mb-2 block text-sm font-semibold text-[#374151]">
                          Email
                        </label>
                        <input
                          id="email"
                          value={user.email}
                          readOnly
                          title="Email tidak bisa diubah"
                          className={`${inputClass} cursor-not-allowed bg-[#f3f4f6] text-[#667085]`}
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-6">
                      <div>
                        <label htmlFor="skills" className="mb-2 block text-sm font-semibold text-[#374151]">
                          Keahlian
                        </label>
                        <input
                          id="skills"
                          name="skills"
                          value={form.skills}
                          onChange={handleChange}
                          placeholder="Pisahkan dengan koma, contoh: React, Figma, SEO"
                          className={inputClass}
                        />
                        <p className="mt-1.5 text-[12px] text-[#9ca3af]">
                          Keahlian dipakai untuk rekomendasi karir dan kursus yang sesuai.
                        </p>
                      </div>
                      <div>
                        <label htmlFor="bio" className="mb-2 block text-sm font-semibold text-[#374151]">
                          Bio
                        </label>
                        <textarea
                          id="bio"
                          name="bio"
                          value={form.bio}
                          onChange={handleChange}
                          rows={5}
                          placeholder="Ceritakan sedikit tentang dirimu..."
                          className={`${inputClass} resize-none`}
                        />
                      </div>
                    </div>
                  )}

                  <div className="mt-10 flex flex-col items-center gap-2">
                    <button
                      type="submit"
                      disabled={isSaving}
                      className="rounded-full bg-gradient-to-r from-[#0A66C2] to-[#0078F0] px-10 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {isSaving ? "Menyimpan..." : "Perbarui"}
                    </button>
                    {savedAt && !isSaving ? (
                      <p className="text-[13px] font-semibold text-[#10b981]">Profil tersimpan ✓</p>
                    ) : null}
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
