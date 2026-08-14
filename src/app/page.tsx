import LandingNavbar from "@/components/landing/LandingNavbar";
import LandingHero from "@/components/landing/LandingHero";
import { inter, plusJakartaSans } from "@/lib/fonts";

export default function LandingPage() {
  return (
    <div
      className={`${inter.variable} ${plusJakartaSans.variable} flex min-h-screen flex-col overflow-x-hidden bg-[#f9fafb] font-[family-name:var(--font-inter)]`}
    >
      <LandingNavbar />

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 pt-8 pb-8 sm:px-6 lg:px-8">
        <LandingHero />
      </main>
    </div>
  );
}
