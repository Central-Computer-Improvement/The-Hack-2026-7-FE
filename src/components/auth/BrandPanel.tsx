import Image from "next/image";
import RevealText from "@/components/auth/RevealText";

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
        <RevealText
          as="h2"
          text={heading}
          delay={100}
          stagger={50}
          className="max-w-sm text-balance text-[36px] leading-[1.15] font-bold tracking-tight text-white"
        />
        <p
          className="auth-fade-up mt-4 max-w-sm text-[16px] leading-relaxed text-white/80"
          style={{ animationDelay: "480ms" }}
        >
          {description}
        </p>
      </div>

      <div
        className="auth-fade-scale relative z-10 flex flex-1 items-center justify-center"
        style={{ animationDelay: "620ms" }}
      >
        <Image
          src="/images/desk-illustration.png"
          alt="Ilustrasi seseorang bekerja di meja dengan laptop"
          width={1180}
          height={1180}
          className="h-full max-h-[480px] w-full max-w-[480px] object-contain"
          priority
        />
      </div>

      <p
        className="auth-fade-up relative z-10 text-[13px] tracking-wide text-white/60"
        style={{ animationDelay: "780ms" }}
      >
        © {new Date().getFullYear()} GraduMate. Semua hak dilindungi.
      </p>
    </div>
  );
}
