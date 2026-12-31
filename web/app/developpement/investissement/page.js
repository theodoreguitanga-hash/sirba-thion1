import { investissement } from "@/data/documents";

export default function Page() {
  return (
    <main className="min-h-screen bg-gray-50 pb-16">
      <header className="border-b-4 border-[#d9a926] bg-[#1b5e3b] text-white">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <h1 className="text-4xl font-bold">Opportunités d’investissement</h1>
          <p className="mt-3">Des pistes pour entreprendre dans la commune de Thion.</p>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4">
        <ul className="mt-8 grid gap-5 md:grid-cols-2">
          {investissement.map((o) => (
            <li key={o.titre} className="rounded-xl border-l-4 border-[#d9a926] bg-white p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-[#1b5e3b]">{o.titre}</h2>
              <p className="mt-2 text-gray-600">{o.texte}</p>
            </li>
          ))}
        </ul>

        <section className="mt-10 rounded-xl bg-[#1b5e3b] p-8 text-white">
          <h2 className="text-2xl font-bold">Vous avez un projet ?</h2>
          <p className="mt-2">Présentez-le à la mairie pour connaître les démarches et les terrains disponibles.</p>
          <a href="/services/mairie" className="mt-5 inline-block rounded-md bg-[#d9a926] px-5 py-3 font-semibold text-black">
            Contacter la mairie
          </a>
        </section>
      </div>
    </main>
  );
}