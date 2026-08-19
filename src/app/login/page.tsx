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
import { ApiError, login, setStoredUser, setToken } from "@/lib/api";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginPage() {
  const router = useRouter();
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
      const { token, user } = await login(email, password);
      setToken(token);
      setStoredUser(user);
      router.push("/manajemen-lowongan");
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        setError("Email atau kata sandi salah. Silakan coba lagi.");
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
        heading="Halo, GraduMate!"
        description="Temukan peluang karir yang tepat untuk fresh graduate, semua dalam satu platform yang praktis dan hemat waktu."
      />

      <div className="flex w-full flex-col justify-center bg-white px-8 py-8 sm:px-16 lg:w-[42%] lg:px-14">
        <div className="mx-auto w-full max-w-[360px]">
          <Logo className="auth-fade-up mb-6" />

          <RevealText
            as="h1"
            text="Masuk ke GraduMate"
            delay={60}
            stagger={45}
            className="mb-2 text-balance text-[26px] leading-[1.2] font-bold text-[#101418]"
          />
          <p className="auth-fade-up mb-6 text-[14px] leading-relaxed text-[#667085]" style={{ animationDelay: "260ms" }}>
            Selamat datang kembali, silakan masukkan detail Anda.
          </p>

          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
            <div className="auth-fade-up" style={{ animationDelay: "320ms" }}>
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

            <div className="auth-fade-up flex flex-col gap-2" style={{ animationDelay: "380ms" }}>
              <PasswordField
                id="password"
                name="password"
                label="Kata Sandi"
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
              className="auth-fade-up w-full cursor-pointer rounded-[10px] bg-[#0e7490] px-5 py-[14px] text-center text-sm font-semibold text-white transition-colors hover:bg-[#0c6379] disabled:cursor-not-allowed disabled:opacity-70"
              style={{ animationDelay: "440ms" }}
            >
              {isSubmitting ? "Memproses..." : "Masuk"}
            </button>
          </form>

          <div className="auth-fade-up my-4 flex items-center gap-3" style={{ animationDelay: "500ms" }}>
            <div className="h-px flex-1 bg-[#e5e7eb]" />
            <div className="text-xs font-medium text-[#9ca3af]">atau</div>
            <div className="h-px flex-1 bg-[#e5e7eb]" />
          </div>

          <div className="auth-fade-up" style={{ animationDelay: "550ms" }}>
            <GoogleButton label="Masuk dengan Google" />
          </div>

          <div
            className="auth-fade-up mt-4 text-center text-[13.5px] leading-relaxed text-[#6b7280]"
            style={{ animationDelay: "600ms" }}
          >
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
