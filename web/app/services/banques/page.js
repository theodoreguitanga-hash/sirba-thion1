
import { categories, etablissements } from "@/data/banques";

export const metadata = { title: "Banques et services financiers à Thion" };

const icones = {
  banque: "M3 10 12 4l9 6M5 10v8m5-8v8m4-8v8m5-8v8M3 20h18",
  microfinance: "M4 7h16v12H4zM4 7l3-3h10l3 3M15 13h2",
  mobile: "M8 3h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM11 18h2",
};

function Icone({ nom }) {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={icones[nom]} />
    </svg>
  );
}

function Fiche({ e }) {
  const infos = [["Village", e.village], ["Adresse", e.adresse], ["Horaires", e.horaires]];
  return (
    <li className="flex flex-col rounded-lg border border-gray-200 bg-white transition-shadow hover:shadow-md">
      <div className="flex items-start gap-4 p-5">
        <span className="rounded-md bg-[#1b5e3b] p-3 text-white"><Icone nom={e.categorie} /></span>
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{e.nom}</h3>
          {e.exemple && (
            <span className="mt-1 inline-block rounded bg-amber-100 px-2 py-0.5 text-sm text-amber-900">
              Donnée fictive
            </span>
          )}
        </div>
      </div>
      <dl className="grid grid-cols-[6rem_1fr] gap-y-2 px-5">
        {infos.map(([label, valeur]) => (
          <div key={label} className="contents">
            <dt className="text-gray-500">{label}</dt>
            <dd className="text-gray-900">{valeur}</dd>
          </div>
        ))}
      </dl>
      <ul className="flex flex-wrap gap-2 p-5" aria-label="Services">
        {e.services.map((s) => (
          <li key={s} className="rounded-full border border-[#1b5e3b]/30 px-3 py-1 text-sm text-[#1b5e3b]">{s}</li>
        ))}
      </ul>
      {e.telephone && (
        <a href={`tel:${e.telephone.replace(/\s/g, "")}`}
          className="mt-auto border-t border-gray-200 py-3 text-center font-semibold text-[#1b5e3b] hover:bg-green-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1b5e3b]">
          Appeler le {e.telephone}
        </a>
      )}
    </li>
  );
}

export default function Page() {
  return (
    <main className="bg-gray-50 pb-16">
      <header className="border-b-4 border-[#d9a926] bg-[#1b5e3b] text-white">
        <div className="mx-auto max-w-5xl px-4 py-10">
          
          <h1 className="mt-3 text-3xl font-bold md:text-4xl">Banques et services financiers</h1>
          <p className="mt-3 max-w-2xl text-green-50">
            Où déposer, retirer, épargner ou demander un crédit dans la commune de Thion.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-4">
        <nav aria-label="Catégories" className="mt-6 flex flex-wrap gap-3">
          {categories.map((c) => (
            <a key={c.id} href={`#${c.id}`}
              className="flex items-center gap-2 rounded-md border border-gray-200 bg-white px-4 py-2 font-medium hover:border-[#1b5e3b]">
              <span className="text-[#1b5e3b]"><Icone nom={c.id} /></span>
              {c.titre}
              <span className="rounded-full bg-gray-100 px-2 text-sm">
                {etablissements.filter((e) => e.categorie === c.id).length}
              </span>
            </a>
          ))}
        </nav>

        {categories.map((c) => {
          const liste = etablissements.filter((e) => e.categorie === c.id);
          return (
            <section key={c.id} id={c.id} className="mt-10 scroll-mt-6">
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">{c.titre}</h2>
              {liste.length === 0 ? (
                <p className="rounded-lg border border-dashed border-gray-300 bg-white p-6 text-gray-600">
                  Aucun établissement enregistré pour le moment.
                </p>
              ) : (
                <ul className="grid gap-5 md:grid-cols-2">
                  {liste.map((e) => <Fiche key={e.id} e={e} />)}
                </ul>
              )}
            </section>
          );
        })}
      </div>
    </main>
  );
}