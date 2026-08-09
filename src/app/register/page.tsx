"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import BrandPanel from "@/components/auth/BrandPanel";
import FormAlert from "@/components/auth/FormAlert";
import FormField from "@/components/auth/FormField";
import GoogleButton from "@/components/auth/GoogleButton";
import Logo from "@/components/auth/Logo";
import { inter, plusJakartaSans } from "@/lib/fonts";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;

export default function RegisterPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!fullName || !email || !password || !confirmPassword) {
      setError("Semua kolom wajib diisi.");
      return;
    }
    if (!EMAIL_PATTERN.test(email)) {
      setError("Format email tidak valid.");
      return;
    }
    if (password.length < MIN_PASSWORD_LENGTH) {
      setError(`Kata sandi minimal ${MIN_PASSWORD_LENGTH} karakter.`);
      return;
    }
    if (password !== confirmPassword) {
      setError("Konfirmasi kata sandi tidak cocok.");
      return;
    }

    setIsSubmitting(true);
    try {
      // TODO: wire up to the real registration endpoint. A "409 email
      // already registered" response should land in this catch block so
      // the alert below shows the message.
      await new Promise((resolve) => setTimeout(resolve, 800));
    } catch {
      setError("Email sudah terdaftar. Gunakan email lain atau masuk ke akun Anda.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div
      className={`${inter.variable} ${plusJakartaSans.variable} flex min-h-screen w-full bg-white font-[family-name:var(--font-inter)]`}
    >
      <BrandPanel
        heading="Gabung bersama GraduMate 🎓"
        description="Satu akun untuk memantau progres tugas akhir, bimbingan, dan jadwal sidang — mulai perjalanan kelulusanmu di sini."
      />

      <div className="flex w-full flex-col justify-center bg-white px-8 py-16 sm:px-16 lg:w-[42%] lg:px-14">
        <div className="mx-auto w-full max-w-[360px]">
          <Logo className="mb-10" />

          <h1 className="mb-2 text-[26px] font-bold text-[#12161c]">Daftar ke GraduMate</h1>
          <p className="mb-9 text-[15px] text-[#6b7280]">
            Buat akun baru untuk mulai mengelola progres tugas akhirmu.
          </p>

          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
            <FormField
              id="fullName"
              name="fullName"
              label="Nama Lengkap"
              type="text"
              autoComplete="name"
              placeholder="Nama lengkap Anda"
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
            />

            <FormField
              id="email"
              name="email"
              label="Email"
              type="email"
              autoComplete="email"
              placeholder="nama@email.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />

            <FormField
              id="password"
              name="password"
              label="Kata Sandi"
              type="password"
              autoComplete="new-password"
              placeholder="••••••••"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />

            <FormField
              id="confirmPassword"
              name="confirmPassword"
              label="Konfirmasi Kata Sandi"
              type="password"
              autoComplete="new-password"
              placeholder="••••••••"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
            />

            {error ? <FormAlert variant="error">{error}</FormAlert> : null}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full cursor-pointer rounded-[10px] bg-[#0e7490] px-5 py-[14px] text-center text-sm font-semibold text-white transition-colors hover:bg-[#0c6379] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? "Memproses..." : "Daftar"}
            </button>
          </form>

          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-[#e5e7eb]" />
            <div className="text-xs text-[#9ca3af]">atau</div>
            <div className="h-px flex-1 bg-[#e5e7eb]" />
          </div>

          <GoogleButton label="Daftar dengan Google" />

          <div className="mt-6 text-center text-[13px] text-[#6b7280]">
            Sudah punya akun?{" "}
            <Link href="/login" className="font-semibold text-[#0e7490] no-underline hover:text-[#0891b2]">
              Masuk
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
