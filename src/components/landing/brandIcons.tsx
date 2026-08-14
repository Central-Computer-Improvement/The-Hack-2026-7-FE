type IconProps = {
  className?: string;
};

/** Minimal monochrome marks for the "Dipercaya oleh" strip — not pixel-exact logos, just recognizable silhouettes. */

export function DribbbleIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.3" />
      <path
        d="M2.5 6.2c2.5.9 6.2 1.1 9.3.2M3.9 11.2c1.3-3.1 3.3-6.4 6.6-8.8M12.6 10c-1.4-.9-3.6-1.4-5.6-1"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function GithubIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <path d="M8 1.5a6.5 6.5 0 0 0-2.055 12.667c.325.06.445-.14.445-.313 0-.154-.006-.665-.009-1.207-1.81.393-2.192-.77-2.192-.77-.296-.752-.723-.952-.723-.952-.591-.404.045-.396.045-.396.653.046.998.671.998.671.581.996 1.526.708 1.898.542.058-.421.227-.708.413-.871-1.445-.164-2.965-.723-2.965-3.217 0-.71.253-1.29.669-1.745-.067-.164-.29-.827.064-1.723 0 0 .546-.175 1.79.667a6.2 6.2 0 0 1 1.629-.219c.553.003 1.11.075 1.63.219 1.24-.842 1.785-.667 1.785-.667.355.896.132 1.559.065 1.723.417.455.667 1.035.667 1.745 0 2.5-1.523 3.051-2.974 3.212.234.202.442.6.442 1.21 0 .873-.008 1.578-.008 1.792 0 .175.118.377.449.313A6.501 6.501 0 0 0 8 1.5Z" />
    </svg>
  );
}

export function FacebookIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <path d="M14 8a6 6 0 1 0-6.938 5.929V9.891H5.598V8h1.464V6.53c0-1.445.861-2.243 2.178-2.243.631 0 1.29.113 1.29.113v1.42h-.727c-.716 0-.94.445-.94.9V8h1.6l-.256 1.891H8.863v4.038A6.002 6.002 0 0 0 14 8Z" />
    </svg>
  );
}

export function FigmaIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <path d="M6 1.5h2.5A2.25 2.25 0 0 1 10.75 3.75 2.25 2.25 0 0 1 8.5 6H6V1.5Z" fill="currentColor" />
      <path d="M3.75 5.25A2.25 2.25 0 0 1 6 3H8.5v4.5H6a2.25 2.25 0 0 1-2.25-2.25Z" fill="currentColor" opacity="0.6" />
      <path d="M3.75 9.75A2.25 2.25 0 0 1 6 7.5h2.5V12H6a2.25 2.25 0 0 1-2.25-2.25Z" fill="currentColor" opacity="0.4" />
      <circle cx="8.5" cy="9.75" r="2.25" fill="currentColor" opacity="0.75" />
    </svg>
  );
}

export function TelegramIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <path d="M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13Zm3.06 4.44-1.16 5.46c-.087.39-.317.485-.642.302l-1.775-1.31-.856.824c-.095.095-.174.174-.357.174l.128-1.815 3.303-2.984c.144-.128-.031-.199-.223-.072L5.7 8.606l-1.755-.548c-.382-.12-.39-.382.08-.565l6.858-2.643c.318-.117.596.076.494.591Z" />
    </svg>
  );
}
