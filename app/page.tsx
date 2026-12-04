import Link from "next/link";
import { MODULES } from "@/lib/navigation";
import { ModuleCard } from "@/components/ModuleCard";

export default function Home() {
  return (
    <div>
      <section className="bg-gradient-to-b from-teal-50 via-white to-white">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">
            Piloto en Piura · Expansión nacional
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Explora. Descubre. Comparte.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Rutiva es una página web para descubrir destinos del Perú, planificar
            recorridos según transporte, tiempo y presupuesto, y compartir lo
            que los viajeros encuentran.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/explorar"
              className="inline-flex h-12 items-center justify-center rounded-full bg-teal-700 px-6 text-sm font-semibold text-white transition-colors hover:bg-teal-800"
            >
              Explorar destinos
            </Link>
            <Link
              href="/planificador"
              className="inline-flex h-12 items-center justify-center rounded-full border border-slate-300 bg-white px-6 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
            >
              Planificar un recorrido
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Explora Rutiva
          </h2>
          <p className="mt-3 text-slate-600">
            Una sola plataforma para descubrir, planificar y compartir. La
            información territorial se organiza por departamento, provincia y
            distrito desde el inicio.
          </p>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MODULES.slice(0, 6).map((module) => (
            <ModuleCard
              key={module.href}
              title={module.title}
              href={module.href}
              description={module.description}
            />
          ))}
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Cómo funciona
          </h2>
          <ol className="mt-8 grid gap-6 sm:grid-cols-3">
            {[
              {
                step: "01",
                title: "Explora",
                text: "Consulta destinos, categorías y mapas para conocer qué hay en cada lugar.",
              },
              {
                step: "02",
                title: "Planifica",
                text: "Define transporte, tiempo y presupuesto para recibir un recorrido sugerido.",
              },
              {
                step: "03",
                title: "Comparte",
                text: "Publica descubrimientos, arma tu álbum y colecciona estampitas.",
              },
            ].map((item) => (
              <li key={item.step} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
                <span className="text-sm font-mono font-semibold text-teal-700">
                  {item.step}
                </span>
                <h3 className="mt-3 text-lg font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}