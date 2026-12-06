import Image from "next/image";
import Link from "next/link";
import { Icon, type IconName } from "@/components/app/Icon";

const categories: Array<{
  label: string;
  subtitle: string;
  href: string;
  image: string;
  icon: IconName;
  iconClassName: string;
}> = [
  {
    label: "Cultura",
    subtitle: "Historia y tradición",
    href: "/explorar?categoria=cultura",
    image: "/images/rutiva/cultura.jpg",
    icon: "landmark",
    iconClassName: "bg-amber-vivid text-forest-deep",
  },
  {
    label: "Gastronomía",
    subtitle: "Sabores de Piura",
    href: "/explorar?categoria=gastronomia",
    image: "/images/rutiva/gastronomia.jpg",
    icon: "utensils",
    iconClassName: "bg-amber-gold text-forest-deep",
  },
  {
    label: "Playas",
    subtitle: "Sol y mar",
    href: "/explorar?categoria=playas",
    image: "/images/rutiva/playas.jpg",
    icon: "sun",
    iconClassName: "bg-sky-accent text-forest-deep",
  },
  {
    label: "Naturaleza",
    subtitle: "Aventura y paisajes",
    href: "/explorar?categoria=naturaleza",
    image: "/images/rutiva/naturaleza.jpg",
    icon: "mountain",
    iconClassName: "bg-emerald-vivid text-on-primary",
  },
  {
    label: "Modo Motero",
    subtitle: "Rutas y paradas",
    href: "/explorar?categoria=motero",
    image: "/images/rutiva/motero.jpg",
    icon: "motorcycle",
    iconClassName: "bg-purple-accent text-on-primary",
  },
];

export function CategoryGrid() {
  return (
    <section aria-label="Categorías de exploración">
      <div className="flex gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-5 md:overflow-visible">
        {categories.map((category) => (
          <Link
            key={category.label}
            href={category.href}
            className="group relative h-24 w-[55%] shrink-0 overflow-hidden rounded-2xl sm:h-28 sm:w-64 md:w-auto md:h-[108px]"
          >
            <Image
              src={category.image}
              alt={category.label}
              fill
              sizes="(min-width:768px) 220px, 55vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/95 via-forest-deep/45 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end gap-2 p-3">
              <div className="flex min-w-0 items-center gap-2">
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${category.iconClassName}`}
                >
                  <Icon name={category.icon} className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-label-lg text-white">
                    {category.label}
                  </p>
                  <p className="truncate text-body-sm text-on-primary-container">
                    {category.subtitle}
                  </p>
                </div>
                </div>
              </div>
            </Link>
        ))}
      </div>
    </section>
  );
}