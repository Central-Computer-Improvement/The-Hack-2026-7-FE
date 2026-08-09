const VARIANTS = {
  error: {
    bg: "bg-[#fef2f2]",
    border: "border-[#fecdd3]",
    icon: "text-[#e11d48]",
    text: "text-[#b91c1c]",
  },
  success: {
    bg: "bg-[#f0fdfa]",
    border: "border-[#99f6e4]",
    icon: "text-[#0e7490]",
    text: "text-[#0f766e]",
  },
} as const;

export default function FormAlert({
  variant = "error",
  children,
}: {
  variant?: keyof typeof VARIANTS;
  children: React.ReactNode;
}) {
  const styles = VARIANTS[variant];

  return (
    <div
      role="alert"
      className={`flex items-start gap-2.5 rounded-[10px] border ${styles.border} ${styles.bg} px-4 py-3`}
    >
      {variant === "error" ? (
        <svg
          className={`mt-0.5 h-4 w-4 flex-none ${styles.icon}`}
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M8.257 3.099c.765-1.36 2.72-1.36 3.486 0l6.516 11.59c.75 1.334-.213 2.987-1.743 2.987H3.484c-1.53 0-2.493-1.653-1.743-2.987L8.257 3.1zM11 14a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm-.25-6.25a.75.75 0 0 0-1.5 0v3.5a.75.75 0 0 0 1.5 0v-3.5z"
            clipRule="evenodd"
          />
        </svg>
      ) : (
        <svg
          className={`mt-0.5 h-4 w-4 flex-none ${styles.icon}`}
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16zm3.857-9.809a.75.75 0 0 0-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.137-.089l4-5.5z"
            clipRule="evenodd"
          />
        </svg>
      )}
      <p className={`text-[13px] leading-snug font-medium ${styles.text}`}>{children}</p>
    </div>
  );
}
