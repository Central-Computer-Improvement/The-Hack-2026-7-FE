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

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!email || !password) {
      setError("Email dan kata sandi wajib diisi.");
      return;
    }
    if (!EMAIL_PATTERN.test(email)) {
      setError("Format email tidak valid.");
      return;
    }

    setIsSubmitting(true);
    try {
      // TODO: wire up to the real authentication endpoint. A 401/invalid-
      // credentials response should land in this catch block so the alert
      // below shows "Email atau kata sandi salah."
      await new Promise((resolve) => setTimeout(resolve, 800));
    } catch {
      setError("Email atau kata sandi salah. Silakan coba lagi.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div
      className={`${inter.variable} ${plusJakartaSans.variable} flex min-h-screen w-full bg-white font-[family-name:var(--font-inter)]`}
    >
      <BrandPanel
        heading="Halo, GraduMate! 👋"
        description="Kelola progres tugas akhir, bimbingan, dan jadwal sidang kamu dalam satu tempat — praktis dan hemat waktu."
      />

      <div className="flex w-full flex-col justify-center bg-white px-8 py-16 sm:px-16 lg:w-[42%] lg:px-14">
        <div className="mx-auto w-full max-w-[360px]">
          <Logo className="mb-10" />

          <h1 className="mb-2 text-[26px] font-bold text-[#12161c]">Masuk ke GraduMate</h1>
          <p className="mb-9 text-[15px] text-[#6b7280]">
            Selamat datang kembali, silakan masukkan detail Anda.
          </p>

          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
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

            <div className="flex flex-col gap-3">
              <FormField
                id="password"
                name="password"
                label="Kata Sandi"
                type="password"
                autoComplete="current-password"
                placeholder="••••••••"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
              <Link
                href="#"
                className="self-end text-[13px] font-semibold whitespace-nowrap text-[#0e7490] no-underline hover:text-[#0891b2]"
              >
                Lupa sandi?
              </Link>
            </div>

            {error ? <FormAlert variant="error">{error}</FormAlert> : null}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full cursor-pointer rounded-[10px] bg-[#0e7490] px-5 py-[14px] text-center text-sm font-semibold text-white transition-colors hover:bg-[#0c6379] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? "Memproses..." : "Masuk"}
            </button>
          </form>

          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-[#e5e7eb]" />
            <div className="text-xs text-[#9ca3af]">atau</div>
            <div className="h-px flex-1 bg-[#e5e7eb]" />
          </div>

          <GoogleButton label="Masuk dengan Google" />

          <div className="mt-6 text-center text-[13px] text-[#6b7280]">
            Belum punya akun?{" "}
            <Link href="/register" className="font-semibold text-[#0e7490] no-underline hover:text-[#0891b2]">
              Daftar
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
