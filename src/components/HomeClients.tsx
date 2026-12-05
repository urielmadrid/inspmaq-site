import Image from "next/image";

/**
 * Mural de empresas atendidas. Fica oculto enquanto a lista estiver vazia.
 * Para ativar, coloque as logos em public/clientes/ e adicione aqui, só com clientes que autorizaram:
 * { name: "Nome da empresa", logo: "/clientes/nome-da-empresa.png" }
 */
const clients: { name: string; logo: string }[] = [];

export default function HomeClients() {
  if (clients.length === 0) return null;

  return (
    <section className="hairline-t py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <p className="eyebrow">Quem já trabalhou com a Inspmaq</p>
        <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {clients.map((client) => (
            <li
              key={client.name}
              className="flex h-24 items-center justify-center border border-white/10 bg-brand-panel/50 p-4 grayscale transition hover:bg-brand-panel hover:grayscale-0"
            >
              <Image src={client.logo} alt={client.name} width={160} height={64} className="max-h-14 w-auto object-contain" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}