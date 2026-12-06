import Link from "next/link";

interface ModuleCardProps {
  title: string;
  href: string;
  description: string;
}

export function ModuleCard({ title, href, description }: ModuleCardProps) {
  return (
    <Link
      href={href}
      className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
    >
      <h3 className="text-lg font-semibold text-slate-900 group-hover:text-teal-800">
        {title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{description}</p>
      <span className="mt-4 text-sm font-semibold text-teal-700">
        Abrir <span aria-hidden>→</span>
      </span>
    </Link>
  );
}