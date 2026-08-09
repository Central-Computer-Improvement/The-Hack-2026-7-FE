import Image from "next/image";

export default function BrandPanel({
  heading,
  description,
}: {
  heading: string;
  description: string;
}) {
  return (
    <div
      className="relative hidden w-full flex-col justify-between overflow-hidden p-12 lg:flex lg:w-[58%]"
      style={{ backgroundImage: "linear-gradient(160deg, #22c9e8 0%, #0e7490 100%)" }}
    >
      {/* decorative arcs */}
      <svg
        className="pointer-events-none absolute -left-24 top-1/2 h-[520px] w-[520px] -translate-y-1/2 opacity-25"
        viewBox="0 0 520 520"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="260" cy="260" r="259" stroke="white" strokeWidth="1" />
        <circle cx="260" cy="260" r="200" stroke="white" strokeWidth="1" />
        <circle cx="260" cy="260" r="140" stroke="white" strokeWidth="1" />
      </svg>

      <div className="relative z-10">
        <svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true">
          <path d="M15 0 L18 12 L30 15 L18 18 L15 30 L12 18 L0 15 L12 12 Z" fill="white" fillOpacity="0.9" />
        </svg>
        <h2 className="mt-8 max-w-sm text-[32px] leading-tight font-bold text-white">{heading}</h2>
        <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-white/80">{description}</p>
      </div>

      <div className="relative z-10 flex flex-1 items-center justify-center">
        <Image
          src="/images/desk-illustration.png"
          alt="Ilustrasi seseorang bekerja di meja dengan laptop"
          width={1180}
          height={1180}
          className="h-full max-h-[380px] w-full max-w-[380px] object-contain"
          priority
        />
      </div>

      <p className="relative z-10 text-xs text-white/60">
        © {new Date().getFullYear()} GraduMate. Semua hak dilindungi.
      </p>
    </div>
  );
}
