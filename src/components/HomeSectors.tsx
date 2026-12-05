import Link from "next/link";
import { ArrowUpRight, Factory, Ship, Truck, Wheat } from "lucide-react";

const sectors = [
  {
    icon: Factory,
    label: "Indústria",
    text: "Manutenção, inspeção e assistência técnica em equipamentos de operações industriais.",
    href: "/servicos#manutencao",
  },
  {
    icon: Ship,
    label: "Operações portuárias",
    text: "Atuação em ambientes portuários, com normas de referência como a NR-29, conforme a atividade.",
    href: "/servicos#inspecoes",
  },
  {
    icon: Truck,
    label: "Obras e movimentação de cargas",
    text: "Caminhão guindauto com operador para carregar, transportar e movimentar cargas.",
    href: "/servicos#guindauto",
  },
  {
    icon: Wheat,
    label: "Descarga de caminhões",
    text: "Assistência técnica em tombadores industriais de descarga, incluindo equipamentos SAUR.",
    href: "/servicos#saur",
  },
];

/** Setores em que a INSPMAQ atua: cartões diretos, no formato comum aos sites industriais da região. */
export default function HomeSectors() {
  return (
    <section className="hairline-t py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="max-w-3xl">
          <p className="eyebrow">Onde atuamos</p>
          <h2 className="mt-5 font-heading text-3xl font-bold leading-[1.1] text-brand-text md:text-4xl">
            Do pátio industrial ao cais: equipamentos que não podem parar.
          </h2>
        </div>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {sectors.map((sector) => (
            <li key={sector.label}>
              <Link
                href={sector.href}
                className="group relative flex h-full flex-col overflow-hidden border border-white/10 bg-brand-panel/60 p-6 transition duration-300 hover:-translate-y-1 hover:border-brand-lime/50 hover:bg-brand-panel"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-brand-lime transition-transform duration-300 group-hover:scale-x-100"
                />
                <span className="flex items-start justify-between">
                  <sector.icon size={30} strokeWidth={1.5} className="text-brand-lime" aria-hidden="true" />
                  <ArrowUpRight
                    size={20}
                    aria-hidden="true"
                    className="text-white/30 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-lime"
                  />
                </span>
                <h3 className="mt-8 font-heading text-xl font-bold text-white">{sector.label}</h3>
                <p className="mt-3 text-sm leading-6 text-brand-muted">{sector.text}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}