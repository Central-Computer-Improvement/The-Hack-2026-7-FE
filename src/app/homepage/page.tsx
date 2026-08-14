"use client";

import CategoryFilterBar from "@/components/layout/CategoryFilterBar";
import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/home/HeroSection";
import PromoBanners from "@/components/home/PromoBanners";
import { inter, plusJakartaSans } from "@/lib/fonts";

// TODO: replace with the logged-in user's real session data once auth is wired up.
// This page assumes the visitor is already authenticated and has filled in their
// profile — that's what makes "Rekomendasi Karir Sesuai Profil" meaningful. Until
// then it's stubbed with a demo user so the page renders.
const DEMO_USER = { name: "Keanu Pratama", avatarUrl: undefined };

export default function Homepage() {
  return (
    <div
      className={`${inter.variable} ${plusJakartaSans.variable} flex min-h-screen flex-col bg-[#f9fafb] font-[family-name:var(--font-inter)]`}
    >
      <Navbar user={DEMO_USER} notificationCount={0} />
      {/* Page-specific: only the job/course listing page needs this, so it's
          composed here rather than baked into Navbar itself. */}
      <CategoryFilterBar />

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 pt-12 pb-8 sm:px-6 sm:pt-16 lg:px-8">
        <PromoBanners className="mx-4 lg:mx-20" />
        <HeroSection />
      </main>
    </div>
  );
}
