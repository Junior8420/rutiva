import { LogoMark } from "./LogoMark";

export function SiteFooter() {
  return (
    <footer className="mt-6 bg-forest-deep px-4 pb-24 pt-8 text-on-primary sm:px-6 lg:pb-10">
      <div className="mx-auto flex max-w-[1360px] flex-col items-center justify-between gap-6 md:flex-row">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-container">
            <LogoMark className="h-9 w-9" />
          </span>
          <span className="font-display text-lg font-bold">Rutiva</span>
        </div>

        <p className="text-center text-xs text-on-primary-container">
          © Rutiva · Piura, tierra de aventuras
        </p>
      </div>
    </footer>
  );
}