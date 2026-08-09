export default function Logo({ className = "" }: { className?: string }) {
  return (
    <div
      className={`text-2xl leading-none font-extrabold tracking-tight font-[family-name:var(--font-plus-jakarta)] ${className}`}
    >
      <span className="text-[#333333]">Gradu</span>
      <span
        className="bg-clip-text text-transparent"
        style={{ backgroundImage: "linear-gradient(120deg, #22c9e8, #0e7490)" }}
      >
        Mate
      </span>
    </div>
  );
}
