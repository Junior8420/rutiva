import Link from "next/link";

interface ModulePlaceholderProps {
  title: string;
  description: string;
  note?: string;
}

export function ModulePlaceholder({
  title,
  description,
  note = "Esta sección se está estructurando. La implementación se priorizará según las etapas del proyecto.",
}: ModulePlaceholderProps) {
  return (
    <section className="mx-auto max-w-3xl px-6 py-20">
      <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">
        Rutiva
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        {title}
      </h1>
      <p className="mt-4 text-lg leading-8 text-slate-600">{description}</p>
      <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-sm leading-6 text-slate-600">
        {note}
      </div>
      <Link
        href="/explorar"
        className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-800"
      >
        <span aria-hidden>←</span> Volver a explorar
      </Link>
    </section>
  );
}