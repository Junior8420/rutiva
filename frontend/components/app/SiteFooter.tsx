import { Icon, type IconName } from "./Icon";
import { LogoMark } from "./LogoMark";

const footerLinks = [
  "Sobre nosotros",
  "Contacto",
  "Términos y condiciones",
  "Privacidad",
];

const socials: Array<{ label: string; icon: IconName }> = [
  { label: "Facebook", icon: "facebook" },
  { label: "Instagram", icon: "instagram" },
  { label: "YouTube", icon: "youtube" },
  { label: "TikTok", icon: "tiktok" },
];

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

        <nav
          aria-label="Enlaces del pie de página"
          className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-on-primary-container"
        >
          {footerLinks.map((link) => (
            <a key={link} href="#" className="hover:text-white">
              {link}
            </a>
          ))}
        </nav>

        <div className="flex flex-col items-center gap-3 sm:flex-row">
          <div className="flex items-center gap-2">
            {socials.map((social) => (
              <a
                key={social.label}
                href="#"
                aria-label={`${social.label} de Rutiva`}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-container text-on-primary hover:opacity-80"
              >
                <Icon name={social.icon} className="h-4 w-4" />
              </a>
            ))}
          </div>
          <p className="font-display italic text-amber-gold">
            Piura, tierra de aventuras
          </p>
        </div>
      </div>
    </footer>
  );
}