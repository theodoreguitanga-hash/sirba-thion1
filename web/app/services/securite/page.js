import { urgences, informations } from "@/data/securite";
import FormulaireAlerte from "./FormulaireAlerte";

export const metadata = { title: "Informations de sécurité à Thion" };

export default function Page() {
  return (
    <main className="min-h-screen bg-gray-50 pb-16">
      <header className="border-b-4 border-[#d9a926] bg-[#1b5e3b] text-white">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <h1 className="text-3xl font-bold md:text-4xl">Sécurité</h1>
          <p className="mt-3 text-green-50">Numéros d'urgence et informations vérifiées.</p>
          <a href="#alerte" className="mt-6 inline-block rounded-md bg-red-700 px-6 py-3 font-semibold hover:bg-red-800">
            Signaler une alerte
          </a>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4">
        <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {urgences.map((u) => (
            <li key={u.numero}>
              <a href={`tel:${u.numero}`} className="block rounded-xl border border-gray-200 bg-white p-5 text-center hover:border-red-600">
                <span className="block text-4xl font-bold text-red-700">{u.numero}</span>
                <span className="text-gray-700">{u.nom}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <section>
        <h2 className="mb-4 text-2xl font-semibold">Informations vérifiées</h2>
        {informations.length === 0 ? (
          <p className="rounded-xl border border-dashed border-gray-300 bg-white p-6 text-gray-600">
            Aucune information publiée pour le moment.
          </p>
        ) : (
          <ul className="grid gap-4">
            {informations.map((i) => (
              <li key={i.id} className="rounded-xl border border-gray-200 bg-white p-5">
                <p className="text-sm text-gray-500">{i.date}, {i.lieu}</p>
                <h3 className="font-semibold">{i.titre}</h3>
                <p className="text-gray-700">{i.texte}</p>
              </li>
            ))}
          </ul>
        )}
          </section>

          <section id="alerte" className="scroll-mt-6">
            <h2 className="mb-4 text-2xl font-semibold">Signaler une alerte</h2>
            <p className="mb-4 text-gray-600">
              En cas de danger immédiat, appelez le 17 ou le 16. Décrivez uniquement les faits,
              sans accuser personne et sans signaler les mouvements des forces de sécurité.
            </p>
            <FormulaireAlerte />
          </section>
        </div>
      </div>
    </main>
  );
}