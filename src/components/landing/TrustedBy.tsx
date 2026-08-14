import { DribbbleIcon, FacebookIcon, FigmaIcon, GithubIcon, TelegramIcon } from "./brandIcons";

const BRANDS = [
  { label: "Dribbble", icon: DribbbleIcon },
  { label: "Github", icon: GithubIcon },
  { label: "Facebook", icon: FacebookIcon },
  { label: "Figma", icon: FigmaIcon },
  { label: "Telegram", icon: TelegramIcon },
];

export default function TrustedBy({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-x-6 gap-y-2 ${className}`}>
      <span className="text-[13px] font-semibold text-[#12161c]">Dipercayai oleh:</span>
      {BRANDS.map(({ label, icon: Icon }) => (
        <span key={label} className="flex items-center gap-1.5 text-[13px] font-medium text-[#9aa1a9]">
          <Icon className="h-4 w-4" />
          {label}
        </span>
      ))}
    </div>
  );
}
