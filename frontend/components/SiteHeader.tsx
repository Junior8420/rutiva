import Link from "next/link";
import { NAV_LINKS } from "@/lib/navigation";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <svg
            viewBox="0 0 32 32"
            className="h-8 w-8"
            role="img"
            aria-label="Rutiva"
          >
            <circle cx="16" cy="16" r="14" className="fill-teal-700" />
            <path
              d="M9.5 21c3.6-8.4 7.4-8.4 11 0"
              fill="none"
              stroke="#ffffff"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <circle cx="9.5" cy="21" r="2.1" className="fill-white" />
            <circle cx="22.5" cy="21" r="2.1" className="fill-white" />
          </svg>
          <span className="text-lg font-bold tracking-tight text-slate-900">
            Rutiva
          </span>
        </Link>
        <nav
          aria-label="Navegación principal"
          className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-slate-600"
        >
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="transition-colors hover:text-teal-700">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}