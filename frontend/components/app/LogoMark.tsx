export function LogoMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
      <circle cx="24" cy="14" r="6" fill="#F5A623" />
      <path d="M6 36 18 18l8 10 7-8 12 16H6Z" fill="#1B7A5E" />
      <path
        d="M20 36c2-5 7-7 5-11"
        stroke="#F28C18"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}