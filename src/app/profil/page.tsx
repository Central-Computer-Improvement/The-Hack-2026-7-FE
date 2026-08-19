"use client";

import { useState } from "react";
import Link from "next/link";

// Data kategori menu (pakai emoji biar simpel, gak perlu import icon library)
const categories = [
  { label: "Teknologi & Informasi", icon: "💻" },
  { label: "Grafik & Desain", icon: "🎨" },
  { label: "Digital Marketing", icon: "📢" },
  { label: "Vidio & Animasi", icon: "🎬" },
  { label: "Karya Tulis", icon: "✍️" },
  { label: "Musik & Audio", icon: "🎵" },
  { label: "Bisnis", icon: "💼" },
  { label: "Desain Interior", icon: "🏠" },
  { label: "Layanan AI", icon: "🤖" },
  { label: "Analisa Data", icon: "📊" },
  { label: "Sosial", icon: "👥" },
];

type ProfileField = { label: string; name: string; type?: string };

// Data field form, biar gampang di-render pakai .map()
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

// Field untuk form Dokumen (riwayat kegiatan/prestasi)
const documentFields: ProfileField[] = [
  { label: "Nama Kegiatan", name: "activityName" },
  { label: "Tingkat", name: "level" },
  { label: "Tahun", name: "year" },
  { label: "Penyelenggara", name: "organizer" },
  { label: "Peringkat", name: "rank" },
  { label: "Lokasi", name: "location" },
];

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("informasi"); // "informasi" | "dokumen"
  const [formData, setFormData] = useState<Record<string, string>>({});

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    console.log("Data yang dikirim:", formData);
    // TODO: sambungkan ke API update profil
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ===== NAVBAR ===== */}
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center gap-6 px-6 py-3">
          {/* Logo */}
          <Link href="/homepage" className="flex items-center gap-1 text-xl font-bold">
            <span className="text-blue-500">✈</span>
            <span className="text-gray-900">GraduMate</span>
          </Link>

          {/* Menu */}
          <nav className="flex items-center gap-5 text-sm font-medium text-gray-700">
            <Link href="/manajemen-lowongan" className="flex items-center gap-1 hover:text-blue-500">
              Cari Kerja <span className="text-xs">▾</span>
            </Link>
            <Link href="/kursus" className="flex items-center gap-1 hover:text-blue-500">
              Belajar Kursus <span className="text-xs">▾</span>
            </Link>
          </nav>

          {/* Search bar */}
          <div className="mx-auto w-full max-w-md">
            <input
              type="text"
              placeholder="Cari pekerjaan impianmu"
              className="w-full rounded-full border border-gray-300 px-4 py-2 text-sm outline-none focus:border-blue-400"
            />
          </div>

          {/* Icons */}
          <div className="flex items-center gap-4 text-gray-500">
            <Link href="/riwayat-lamaran" aria-label="Lamaran" className="hover:text-blue-500">📄</Link>
            <button aria-label="Pesan" className="hover:text-blue-500">✉️</button>
            <Link href="/notifications" aria-label="Notifikasi" className="hover:text-blue-500">☰</Link>
            <Link href="/profil" aria-label="Profil">
              <div className="h-8 w-8 overflow-hidden rounded-full bg-gray-200">
                <img
                  src="https://media.gettyimages.com/id/985138634/photo/portrait-of-smiling-young-man-wearing-eyeglasses.jpg?s=170667a&w=gi&k=20&c=7gLCo_r7kJlt0kQ_eqDne5_Q4q--kV3eqc44rxmtXjk="
                  alt="Foto profil"
                  className="h-full w-full object-cover"
                />
              </div>
            </Link>
            <Link
              href="/job-posting"
              className="rounded-full bg-blue-500 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-600"
            >
              Buat Lowongan
            </Link>
          </div>
        </div>

        {/* Category bar */}
        <div className="border-t border-gray-100">
          <div className="mx-auto flex max-w-7xl items-center gap-6 overflow-x-auto px-6 py-2 text-sm text-gray-600">
            {categories.map((c) => (
              <Link
                key={c.label}
                href={`/manajemen-lowongan?category=${encodeURIComponent(c.label)}`}
                className="flex shrink-0 items-center gap-1.5 hover:text-blue-500"
              >
                <span>{c.icon}</span>
                <span>{c.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </header>

      {/* ===== KONTEN UTAMA ===== */}
      <main className="mx-auto max-w-6xl px-4 py-8">
        {/* Bingkai gradasi biru */}
        <div className="rounded-3xl bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-600 p-2">
          <div className="grid grid-cols-1 gap-0 rounded-[1.4rem] bg-white md:grid-cols-[280px_1fr]">
            {/* ===== SIDEBAR KIRI ===== */}
            <div className="flex flex-col items-center gap-4 rounded-l-[1.4rem] bg-white p-8">
              <div className="h-32 w-32 overflow-hidden rounded-full bg-gray-200">
                <img
                  src="https://i.pravatar.cc/200?img=13"
                  alt="Foto Robert Fox"
                  className="h-full w-full object-cover"
                />
              </div>
              <h2 className="text-xl font-bold text-gray-900">Robert Fox</h2>

              <Link
                href="/riwayat-lamaran"
                className="w-full rounded-xl border border-gray-300 py-2.5 text-center text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Riwayat Lamaran
              </Link>
              <button className="w-full rounded-xl border border-gray-300 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50">
                Status Lamaran
              </button>
            </div>

            {/* ===== KONTEN KANAN ===== */}
            <div className="rounded-r-[1.4rem] bg-gray-100 p-8">
              {/* Tabs */}
              <div className="mb-8 flex gap-4">
                <button
                  onClick={() => setActiveTab("informasi")}
                  className={`rounded-full px-6 py-2.5 text-sm font-semibold transition ${
                    activeTab === "informasi"
                      ? "bg-gradient-to-r from-cyan-400 to-blue-500 text-white shadow"
                      : "bg-gray-300 text-white"
                  }`}
                >
                  Informasi Pribadi
                </button>
                <button
                  onClick={() => setActiveTab("dokumen")}
                  className={`rounded-full px-6 py-2.5 text-sm font-semibold transition ${
                    activeTab === "dokumen"
                      ? "bg-gradient-to-r from-cyan-400 to-blue-500 text-white shadow"
                      : "bg-gray-300 text-white"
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
                        <label
                          htmlFor={field.name}
                          className="mb-2 block text-sm font-semibold text-gray-800"
                        >
                          {field.label}
                        </label>
                        <input
                          id={field.name}
                          name={field.name}
                          type={field.type || "text"}
                          value={formData[field.name] || ""}
                          onChange={handleChange}
                          className="w-full rounded-lg bg-sky-300/70 px-4 py-3 text-sm text-gray-900 placeholder-gray-600 outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    ))}
                  </div>

                  <div className="mt-10 flex justify-center">
                    <button
                      type="submit"
                      className="rounded-lg border border-gray-400 bg-gray-200 px-10 py-2.5 text-sm font-semibold text-gray-800 hover:bg-gray-300"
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
                        <label
                          htmlFor={field.name}
                          className="mb-2 block text-sm font-semibold text-gray-800"
                        >
                          {field.label}
                        </label>
                        <input
                          id={field.name}
                          name={field.name}
                          type={field.type || "text"}
                          value={formData[field.name] || ""}
                          onChange={handleChange}
                          className="w-full rounded-lg bg-sky-300/70 px-4 py-3 text-sm text-gray-900 placeholder-gray-600 outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    ))}
                  </div>

                  <div className="mt-10 flex justify-center">
                    <button
                      type="submit"
                      className="rounded-lg border border-gray-400 bg-gray-200 px-10 py-2.5 text-sm font-semibold text-gray-800 hover:bg-gray-300"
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
