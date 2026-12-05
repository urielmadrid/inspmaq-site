import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const services = [
  {
    n: "01",
    title: "Manutenção industrial",
    purpose: "Manter equipamentos em condição de trabalho e reduzir paradas inesperadas na produção.",
    items: ["Manutenção preventiva e corretiva", "Solda e caldeiraria", "Reposição de peças e testes após o reparo"],
    href: "/servicos#manutencao",
  },
  {
    n: "02",
    title: "Inspeções técnicas",
    purpose: "Identificar riscos antes que se tornem acidente, multa ou parada de operação.",
    items: ["Referências: NR-11, NR-12, NR-29 e NR-35, conforme a atividade", "Estrutura, sistemas elétrico e hidráulico", "Registros técnicos conforme o serviço executado"],
    href: "/servicos#inspecoes",
  },
  {
    n: "03",
    title: "Locação de caminhão guindauto",
    purpose: "Carregar, transportar e movimentar cargas com um único equipamento, com operador qualificado incluso.",
    items: ["Diferentes capacidades de içamento", "Obras, indústrias e operações portuárias"],
    href: "/servicos#guindauto",
  },
  {
    n: "04",
    title: "Assistência técnica SAUR",
    purpose: "Diagnóstico, manutenção e inspeção em equipamentos SAUR, como os tombadores industriais de descarga.",
    items: ["Manutenção preventiva e corretiva", "Estrutura, sistema hidráulico e segurança", "Registro técnico do trabalho"],
    href: "/servicos#saur",
  },
];

export default function HomeServices() {
  return (
    <section className="hairline-t overflow-hidden py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* Abertura: a imagem se funde ao fundo do site, como no Hero, e o texto fica à esquerda */}
        <div className="relative isolate lg:min-h-[30rem]">
          <div className="relative aspect-[4/3] w-full lg:absolute lg:inset-y-0 lg:-right-6 lg:-z-10 lg:aspect-auto lg:w-[46%]">
            <Image
              src="/hero-inspmaq.webp"
              alt="Soldador e inspetor de segurança ao lado de um caminhão guindauto da INSPMAQ"
              fill
              sizes="(min-width: 1024px) 46vw, 100vw"
              className="object-cover object-center"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#101311] lg:bg-gradient-to-r lg:from-[#101311] lg:via-[#101311]/25 lg:to-transparent" />
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 hidden h-1/5 bg-gradient-to-t from-[#101311] to-transparent lg:block" />
            <div aria-hidden="true" className="absolute inset-x-0 top-0 hidden h-[12%] bg-gradient-to-b from-[#101311] to-transparent lg:block" />
            <div aria-hidden="true" className="absolute inset-y-0 right-0 hidden w-[8%] bg-gradient-to-l from-[#101311] to-transparent lg:block" />
          </div>

          <div className="relative lg:flex lg:min-h-[30rem] lg:max-w-[50%] lg:flex-col lg:justify-center">
            <p className="eyebrow">02 / Serviços</p>
            <h2 className="mt-5 font-heading text-3xl font-bold leading-[1.1] text-brand-text md:text-4xl">
              Manutenção, inspeção e movimentação de cargas fazem parte da mesma realidade industrial.
            </h2>
            <p className="mt-6 text-base leading-7 text-brand-muted">
              A Inspmaq atua em contextos nos quais equipamentos, pessoas e continuidade operacional precisam ser considerados em conjunto. Cada frente responde a uma necessidade diferente da rotina industrial e portuária.
            </p>
          </div>
        </div>

        <ul className="mt-14 grid gap-5 md:grid-cols-2">
          {services.map((service) => (
            <li key={service.n}>
              <Link
                href={service.href}
                className="group relative flex h-full flex-col overflow-hidden border border-white/10 bg-brand-panel/50 p-7 transition duration-300 hover:border-brand-lime/50 hover:bg-brand-panel md:p-8"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-brand-lime transition-transform duration-300 group-hover:scale-x-100"
                />
                <span className="flex items-center justify-between">
                  <span className="font-mono text-sm text-brand-lime">{service.n}</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    size={22}
                    className="text-white/35 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-lime"
                  />
                </span>
                <h3 className="mt-6 font-heading text-2xl font-bold text-white">{service.title}</h3>
                <p className="mt-3 text-sm leading-6 text-brand-muted">{service.purpose}</p>
                <ul className="hairline-t mt-6 space-y-2 pt-5 text-sm text-brand-text">
                  {service.items.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span aria-hidden="true" className="mt-[11px] h-px w-4 shrink-0 bg-brand-lime" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}