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
      <div className="relative z-10">
        <h2 className="max-w-sm text-[32px] leading-tight font-bold text-white">{heading}</h2>
        <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-white/80">{description}</p>
      </div>

      <div className="relative z-10 flex flex-1 items-center justify-center">
        <Image
          src="/images/desk-illustration.png"
          alt="Ilustrasi seseorang bekerja di meja dengan laptop"
          width={1180}
          height={1180}
          className="h-full max-h-[480px] w-full max-w-[480px] object-contain"
          priority
        />
      </div>

      <p className="relative z-10 text-xs text-white/60">
        © {new Date().getFullYear()} GraduMate. Semua hak dilindungi.
      </p>
    </div>
  );
}
