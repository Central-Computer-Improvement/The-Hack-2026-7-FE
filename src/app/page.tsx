"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import LandingNavbar from "@/components/landing/LandingNavbar";
import LandingHero from "@/components/landing/LandingHero";
import { inter, plusJakartaSans } from "@/lib/fonts";
import { getStoredUser, type AuthUser } from "@/lib/api";

function subscribeToSession() {
  return () => {};
}

function getServerSnapshot(): AuthUser | null {
  return null;
}

export default function LandingPage() {
  const router = useRouter();
  const user = useSyncExternalStore(subscribeToSession, getStoredUser, getServerSnapshot);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  // Signed-in visitors land on /homepage instead — this page is the
  // logged-out marketing landing page.
  useEffect(() => {
    if (isMounted && user) {
      router.replace("/homepage");
    }
  }, [isMounted, user, router]);

  // Don't flash the landing page for a visitor who's about to be redirected.
  if (isMounted && user) {
    return null;
  }

  return (
    <div
      className={`${inter.variable} ${plusJakartaSans.variable} flex min-h-screen flex-col overflow-x-hidden bg-[#f9fafb] font-[family-name:var(--font-inter)]`}
    >
      <LandingNavbar />

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 pt-8 pb-8 sm:px-6 lg:px-8">
        {/* Anonymous visitors can't actually search yet — "Telusuri" sends
            them to create an account instead of running the query. */}
        <LandingHero onSearch={() => router.push("/register")} />
      </main>
    </div>
  );
}
