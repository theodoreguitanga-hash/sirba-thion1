import { projets } from "@/data/projets";

export default function Page() {
  return (
    <main className="min-h-screen bg-gray-50 pb-16">
      <header className="border-b-4 border-[#d9a926] bg-[#1b5e3b] text-white">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <h1 className="text-4xl font-bold">Projets</h1>
          <p className="mt-3">Ce qui se construit dans la commune de Thion.</p>
        </div>
      </header>

      <ul className="mx-auto mt-8 grid max-w-6xl gap-5 px-4 md:grid-cols-2">
        {projets.map((p) => (
          <li key={p.titre} className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="flex justify-between gap-4 text-sm">
              <span className="text-gray-500">{p.village}</span>
              <span className="rounded-full bg-amber-100 px-3 py-1 text-amber-900">{p.statut}</span>
            </div>
            <h2 className="mt-2 text-xl font-semibold text-[#1b5e3b]">{p.titre}</h2>
            <p className="mt-2 text-gray-600">{p.texte}</p>
            <div className="mt-4 h-2 rounded-full bg-gray-200">
              <div className="h-2 rounded-full bg-[#d9a926]" style={{ width: `${p.avancement}%` }} />
            </div>
            <p className="mt-1 text-sm text-gray-500">Avancement : {p.avancement} %</p>
          </li>
        ))}
      </ul>
    </main>
  );
}