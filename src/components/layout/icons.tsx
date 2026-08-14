import { useId } from "react";

type IconProps = {
  className?: string;
};

export function SearchIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M17.5 17.5L13.875 13.875M15.8333 9.16667C15.8333 12.8486 12.8486 15.8333 9.16667 15.8333C5.48477 15.8333 2.5 12.8486 2.5 9.16667C2.5 5.48477 5.48477 2.5 9.16667 2.5C12.8486 2.5 15.8333 5.48477 15.8333 9.16667Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HomeIcon({ className = "h-6 w-6" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 3.5L3.5 10.5V19.5C3.5 20.0523 3.94772 20.5 4.5 20.5H9.5V14.5C9.5 13.9477 9.94772 13.5 10.5 13.5H13.5C14.0523 13.5 14.5 13.9477 14.5 14.5V20.5H19.5C20.0523 20.5 20.5 20.0523 20.5 19.5V10.5L12 3.5Z"
        fill="#E0E0E0"
      />
      <path
        d="M12 3.5L2.5 11.5C2.15 11.8 2.1 12.32 2.4 12.67C2.7 13.02 3.22 13.06 3.57 12.76L12 5.65L20.43 12.76C20.78 13.06 21.3 13.02 21.6 12.67C21.9 12.32 21.85 11.8 21.5 11.5L12 3.5Z"
        fill="#A6A6A6"
      />
    </svg>
  );
}

export function MessageIcon({ className = "h-6 w-6" }: IconProps) {
  return (
    <svg
      viewBox="0 0 26 26"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4.33331 17.5V11.076C4.33331 10.9645 4.45066 10.892 4.5504 10.9419L11.6583 14.4958C12.5029 14.9181 13.497 14.9181 14.3416 14.4958L21.4496 10.9419C21.5493 10.892 21.6666 10.9645 21.6666 11.076V17.5C21.6666 18.6046 20.7712 19.5 19.6666 19.5H6.33331C5.22874 19.5 4.33331 18.6046 4.33331 17.5Z"
        fill="#E0E0E0"
      />
      <path
        d="M4.33331 8.50004V9.65734C4.33331 9.71415 4.36541 9.76609 4.41623 9.7915L11.6583 13.4126C12.5029 13.8348 13.497 13.8348 14.3416 13.4126L21.5837 9.7915C21.6345 9.76609 21.6666 9.71415 21.6666 9.65734V8.50004C21.6666 7.39547 20.7712 6.50004 19.6666 6.50004H6.33331C5.22874 6.50004 4.33331 7.39547 4.33331 8.50004Z"
        fill="#A6A6A6"
      />
    </svg>
  );
}

export function ChevronDownIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4 6L8 10L12 6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** "Lit up" counterpart of {@link HomeIcon}, crossfaded in on hover/active. */
export function HomeIconActive({ className = "h-6 w-6" }: IconProps) {
  const gradientId = useId();

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 3.5L3.5 10.5V19.5C3.5 20.0523 3.94772 20.5 4.5 20.5H9.5V14.5C9.5 13.9477 9.94772 13.5 10.5 13.5H13.5C14.0523 13.5 14.5 13.9477 14.5 14.5V20.5H19.5C20.0523 20.5 20.5 20.0523 20.5 19.5V10.5L12 3.5Z"
        fill={`url(#${gradientId})`}
      />
      <path
        d="M12 3.5L2.5 11.5C2.15 11.8 2.1 12.32 2.4 12.67C2.7 13.02 3.22 13.06 3.57 12.76L12 5.65L20.43 12.76C20.78 13.06 21.3 13.02 21.6 12.67C21.9 12.32 21.85 11.8 21.5 11.5L12 3.5Z"
        fill={`url(#${gradientId})`}
      />
      <defs>
        <linearGradient id={gradientId} x1="2.5" y1="12" x2="21.5" y2="12" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3CD8FF" />
          <stop offset="0.769231" stopColor="#34C9FD" />
          <stop offset="1" stopColor="#0C7FF2" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/** "Lit up" counterpart of {@link MessageIcon}, crossfaded in on hover/active. */
export function MessageIconActive({ className = "h-6 w-6" }: IconProps) {
  const gradientId = useId();

  return (
    <svg
      viewBox="0 0 26 26"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4.33331 17.5V11.076C4.33331 10.9645 4.45066 10.892 4.5504 10.9419L11.6583 14.4958C12.5029 14.9181 13.497 14.9181 14.3416 14.4958L21.4496 10.9419C21.5493 10.892 21.6666 10.9645 21.6666 11.076V17.5C21.6666 18.6046 20.7712 19.5 19.6666 19.5H6.33331C5.22874 19.5 4.33331 18.6046 4.33331 17.5Z"
        fill={`url(#${gradientId})`}
      />
      <path
        d="M4.33331 8.50004V9.65734C4.33331 9.71415 4.36541 9.76609 4.41623 9.7915L11.6583 13.4126C12.5029 13.8348 13.497 13.8348 14.3416 13.4126L21.5837 9.7915C21.6345 9.76609 21.6666 9.71415 21.6666 9.65734V8.50004C21.6666 7.39547 20.7712 6.50004 19.6666 6.50004H6.33331C5.22874 6.50004 4.33331 7.39547 4.33331 8.50004Z"
        fill={`url(#${gradientId})`}
      />
      <defs>
        <linearGradient id={gradientId} x1="4.33" y1="13" x2="21.67" y2="13" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3CD8FF" />
          <stop offset="0.769231" stopColor="#34C9FD" />
          <stop offset="1" stopColor="#0C7FF2" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/** Muted (default/at-rest) bell — matches the two-tone gray of {@link HomeIcon}/{@link MessageIcon}. */
export function BellIcon({ className = "h-6 w-6" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M6 8C6 4.68629 8.68629 2 12 2C15.3137 2 18 4.68629 18 8V9.83095C18 11.2503 18.3857 12.6429 19.116 13.8599L19.6694 14.7823C20.0364 15.3941 20.22 15.7 20.2325 15.9497C20.252 16.3366 20.0463 16.6999 19.7045 16.8823C19.4839 17 19.1272 17 18.4138 17H5.5863C4.87286 17 4.51614 17 4.29549 16.8823C3.95374 16.6999 3.74803 16.3366 3.7675 15.9497C3.78006 15.7 3.96359 15.3941 4.33065 14.7823L4.88407 13.8599C5.61428 12.6429 6 11.2503 6 9.83098V8Z"
        fill="#A6A6A6"
      />
      <path
        d="M14.35 18C14.4328 18 14.5007 18.0673 14.493 18.1498C14.4484 18.6254 14.1923 19.0746 13.7678 19.4142C13.2989 19.7893 12.663 20 12 20C11.337 20 10.7011 19.7893 10.2322 19.4142C9.80772 19.0746 9.55165 18.6254 9.50702 18.1498C9.49928 18.0673 9.56716 18 9.65 18L12 18L14.35 18Z"
        fill="#E0E0E0"
      />
    </svg>
  );
}

/** "Lit up" counterpart of {@link BellIcon}, crossfaded in on hover/active. */
export function BellIconActive({ className = "h-6 w-6" }: IconProps) {
  const gradientId = useId();

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M6 8C6 4.68629 8.68629 2 12 2C15.3137 2 18 4.68629 18 8V9.83095C18 11.2503 18.3857 12.6429 19.116 13.8599L19.6694 14.7823C20.0364 15.3941 20.22 15.7 20.2325 15.9497C20.252 16.3366 20.0463 16.6999 19.7045 16.8823C19.4839 17 19.1272 17 18.4138 17H5.5863C4.87286 17 4.51614 17 4.29549 16.8823C3.95374 16.6999 3.74803 16.3366 3.7675 15.9497C3.78006 15.7 3.96359 15.3941 4.33065 14.7823L4.88407 13.8599C5.61428 12.6429 6 11.2503 6 9.83098V8Z"
        fill={`url(#${gradientId})`}
      />
      <path
        d="M14.35 18C14.4328 18 14.5007 18.0673 14.493 18.1498C14.4484 18.6254 14.1923 19.0746 13.7678 19.4142C13.2989 19.7893 12.663 20 12 20C11.337 20 10.7011 19.7893 10.2322 19.4142C9.80772 19.0746 9.55165 18.6254 9.50702 18.1498C9.49928 18.0673 9.56716 18 9.65 18L12 18L14.35 18Z"
        fill="#C1EFFB"
      />
      <defs>
        <linearGradient
          id={gradientId}
          x1="3.00006"
          y1="9.5"
          x2="21"
          y2="9.5"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#3CD7FE" />
          <stop offset="0.447514" stopColor="#2FBAEF" />
          <stop offset="1" stopColor="#0C7FF2" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/** Default profile picture shown whenever no user (or no avatar) is available. */
export function DefaultAvatarIcon({ className = "h-full w-full" }: IconProps) {
  const clipId = useId();

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <clipPath id={clipId}>
          <circle cx="20" cy="20" r="20" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <circle cx="20" cy="20" r="20" fill="#E5E7EB" />
        <circle cx="20" cy="16.5" r="7" fill="#A6A6A6" />
        <path
          d="M4 39C4 30.163 11.163 23 20 23C28.837 23 36 30.163 36 39V40H4V39Z"
          fill="#A6A6A6"
        />
      </g>
    </svg>
  );
}
