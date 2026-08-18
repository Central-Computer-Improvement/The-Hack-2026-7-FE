"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import BrandPanel from "@/components/auth/BrandPanel";
import FormAlert from "@/components/auth/FormAlert";
import FormField from "@/components/auth/FormField";
import GoogleButton from "@/components/auth/GoogleButton";
import Logo from "@/components/auth/Logo";
import PasswordField from "@/components/auth/PasswordField";
import RevealText from "@/components/auth/RevealText";
import { inter, plusJakartaSans } from "@/lib/fonts";
import { ApiError, register, setStoredUser, setToken } from "@/lib/api";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;

export default function RegisterPage() {
  const router = useRouter();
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
      const { token, user } = await register(fullName, email, password);
      setToken(token);
      setStoredUser(user);
      router.push("/homepage");
    } catch (err) {
      if (err instanceof ApiError && err.status === 409) {
        setError("Email sudah terdaftar. Gunakan email lain atau masuk ke akun Anda.");
      } else if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError("Terjadi kesalahan. Silakan coba lagi.");
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div
      className={`${inter.variable} ${plusJakartaSans.variable} flex min-h-screen w-full bg-white font-[family-name:var(--font-inter)]`}
    >
      <BrandPanel
        heading="Gabung bersama GraduMate"
        description="Satu akun untuk menjelajahi lowongan kerja terbaik bagi fresh graduate dan memulai langkah awal karirmu di sini."
      />

      <div className="flex w-full flex-col justify-center bg-white px-8 py-16 sm:px-16 lg:w-[42%] lg:px-14">
        <div className="mx-auto w-full max-w-[360px]">
          <Logo className="auth-fade-up mb-10" />

          <RevealText
            as="h1"
            text="Daftar ke GraduMate"
            delay={60}
            stagger={45}
            className="mb-2 text-balance text-[30px] leading-[1.2] font-bold text-[#101418]"
          />
          <p className="auth-fade-up mb-9 text-[15px] leading-relaxed text-[#667085]" style={{ animationDelay: "260ms" }}>
            Buat akun baru untuk mulai mencari peluang karir impianmu.
          </p>

          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
            <div className="auth-fade-up" style={{ animationDelay: "310ms" }}>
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
            </div>

            <div className="auth-fade-up" style={{ animationDelay: "355ms" }}>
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
            </div>

            <div className="auth-fade-up" style={{ animationDelay: "400ms" }}>
              <PasswordField
                id="password"
                name="password"
                label="Kata Sandi"
                autoComplete="new-password"
                placeholder="••••••••"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </div>

            <div className="auth-fade-up" style={{ animationDelay: "445ms" }}>
              <PasswordField
                id="confirmPassword"
                name="confirmPassword"
                label="Konfirmasi Kata Sandi"
                autoComplete="new-password"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
              />
            </div>

            {error ? <FormAlert variant="error">{error}</FormAlert> : null}

            <button
              type="submit"
              disabled={isSubmitting}
              className="auth-fade-up w-full cursor-pointer rounded-[10px] bg-[#0e7490] px-5 py-[14px] text-center text-sm font-semibold text-white transition-colors hover:bg-[#0c6379] disabled:cursor-not-allowed disabled:opacity-70"
              style={{ animationDelay: "500ms" }}
            >
              {isSubmitting ? "Memproses..." : "Daftar"}
            </button>
          </form>

          <div className="auth-fade-up my-6 flex items-center gap-3" style={{ animationDelay: "550ms" }}>
            <div className="h-px flex-1 bg-[#e5e7eb]" />
            <div className="text-xs font-medium text-[#9ca3af]">atau</div>
            <div className="h-px flex-1 bg-[#e5e7eb]" />
          </div>

          <div className="auth-fade-up" style={{ animationDelay: "600ms" }}>
            <GoogleButton label="Daftar dengan Google" />
          </div>

          <div
            className="auth-fade-up mt-6 text-center text-[13.5px] leading-relaxed text-[#6b7280]"
            style={{ animationDelay: "650ms" }}
          >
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
