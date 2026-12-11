import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-50">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-8 text-sm text-slate-600">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p>© Rutiva · Piloto en Piura</p>
          <p className="text-xs text-slate-500">
            Proyecto en desarrollo.{" "}
            <Link
              href="https://github.com/Junior8420/rutiva"
              className="font-medium text-teal-700 underline-offset-2 hover:underline"
            >
              Ver repositorio
            </Link>
          </p>
        </div>
        <nav aria-label="Enlaces legales" className="flex flex-wrap gap-4 text-xs text-slate-500">
          <Link href="/privacidad" className="hover:text-teal-700">
            Privacidad
          </Link>
          <Link href="/terminos" className="hover:text-teal-700">
            Términos
          </Link>
          <Link href="/ayuda" className="hover:text-teal-700">
            Ayuda
          </Link>
        </nav>
      </div>
    </footer>
  );
}