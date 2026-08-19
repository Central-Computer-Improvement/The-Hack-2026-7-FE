"use client";

import { useState } from "react";
import Link from "next/link";

// Data kategori menu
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

// Data riwayat lamaran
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

export default function RiwayatLamaranPage() {
  const [applications, setApplications] = useState(applicationsData);

  function handleMarkLatest(id: number) {
    console.log("Mark as latest:", id);
    // TODO: connect to API
  }

  function handleDelete(id: number) {
    setApplications((prev) => prev.filter((app) => app.id !== id));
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
            <Link href="/riwayat-lamaran" aria-label="Lamaran" className="hover:text-blue-500">
              📄
            </Link>
            <button aria-label="Pesan" className="hover:text-blue-500">
              ✉️
            </button>
            <Link href="/notifications" aria-label="Notifikasi" className="hover:text-blue-500">
              ☰
            </Link>
            <Link href="/profil" aria-label="Profil">
              <div className="h-8 w-8 overflow-hidden rounded-full bg-gray-200">
                <img
                  src="https://i.pravatar.cc/64?img=13"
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
        {/* Gradient border container */}
        <div className="rounded-3xl bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-600 p-6">
          <div className="rounded-3xl bg-white p-8 md:p-12">
            {/* Title badge */}
            <div className="mb-8 flex justify-center">
              <div className="rounded-full bg-gradient-to-r from-cyan-400 to-sky-500 px-8 py-3 text-center">
                <h1 className="text-xl font-semibold text-white">
                  Riwayat Lamaran
                </h1>
              </div>
            </div>

            {/* Subtitle */}
            <h2 className="mb-8 text-xl font-bold text-gray-800">
              Semua Terbaru
            </h2>

            {/* Applications list */}
            <div className="space-y-4">
              {applications.length > 0 ? (
                applications.map((app) => (
                  <div
                    key={app.id}
                    className="flex items-center justify-between rounded-2xl bg-gray-200 px-8 py-5 transition hover:shadow-md"
                  >
                    {/* Left: Icon & Company name */}
                    <div className="flex items-center gap-6">
                      {/* Envelope icon */}
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-600 text-xl">
                        ✉️
                      </div>

                      {/* Company name */}
                      <h3 className="text-lg font-semibold text-gray-900">
                        {app.company}
                      </h3>
                    </div>

                    {/* Right: Buttons */}
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => handleMarkLatest(app.id)}
                        className="rounded-full bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-2 text-sm font-semibold text-white transition hover:shadow-lg hover:scale-105 active:scale-95"
                      >
                        Terbaru
                      </button>
                      <button
                        onClick={() => handleDelete(app.id)}
                        className="rounded-full bg-gradient-to-r from-red-500 to-red-600 px-6 py-2 text-sm font-semibold text-white transition hover:shadow-lg hover:scale-105 active:scale-95"
                      >
                        Hapus
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <span className="mb-4 text-5xl">📭</span>
                  <p className="text-lg text-gray-500">
                    Belum ada riwayat lamaran
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
