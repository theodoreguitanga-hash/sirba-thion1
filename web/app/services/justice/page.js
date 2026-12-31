import { demarches, juridictions } from "@/data/justice";

export const metadata = { title: "Justice et démarches à Thion" };

export default function Page() {
  return (
    <main className="min-h-screen bg-gray-50 pb-16">
      <header className="border-b-4 border-[#d9a926] bg-[#1b5e3b] text-white">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <h1 className="text-3xl font-bold md:text-4xl">Justice</h1>
          <p className="mt-3 text-green-50">Vos démarches judiciaires et les juridictions à contacter.</p>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-8 px-4 pt-10 lg:grid-cols-[2fr_1fr]">
        <section>
          <h2 className="mb-4 text-2xl font-semibold text-gray-900">Démarches courantes</h2>
          <div className="divide-y divide-gray-200 rounded-xl border border-gray-200 bg-white">
            {demarches.map((d) => (
              <details key={d.titre} className="group p-5" open>
                <summary className="flex cursor-pointer list-none items-center justify-between text-lg font-semibold text-[#1b5e3b]">
                  {d.titre}
                  <span className="text-2xl group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="mt-3 text-gray-700">{d.resume}</p>
                <p className="mt-3 border-l-4 border-[#d9a926] bg-amber-50 p-3 text-gray-800">{d.ou}</p>
              </details>
            ))}
          </div>
        </section>

        <aside>
          <h2 className="mb-4 text-2xl font-semibold text-gray-900">Juridictions</h2>
          <ul className="space-y-4">
            {juridictions.map((j) => (
              <li key={j.nom} className="rounded-xl border border-gray-200 bg-white p-5">
                <h3 className="font-semibold text-gray-900">{j.nom}</h3>
                <p className="mt-2 text-gray-600">Lieu : {j.lieu}</p>
                <p className="text-gray-600">Horaires : {j.horaires}</p>
                {j.telephone && (
                  <a href={`tel:${j.telephone.replace(/\s/g, "")}`} className="mt-3 block font-semibold text-[#1b5e3b] underline">
                    {j.telephone}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </main>
  );
}