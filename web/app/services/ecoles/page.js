import { niveaux, ecoles } from "@/data/ecoles";

export const metadata = { title: "Écoles de la commune de Thion" };

function Fiche({ e }) {
  const infos = [["Village", e.village], ["Statut", e.statut], ["Direction", e.directeur]];
  return (
    <li className="flex flex-col rounded-lg border border-gray-200 bg-white transition-shadow hover:shadow-md">
      <div className="flex items-start gap-4 p-5">
        <span className="rounded-md bg-[#1b5e3b] p-3 text-white">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor"
            strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5M22 9v6" />
          </svg>
        </span>
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{e.nom}</h3>
          {e.exemple && (
            <span className="mt-1 inline-block rounded bg-amber-100 px-2 py-0.5 text-sm text-amber-900">
              Donnée fictive
            </span>
          )}
        </div>
      </div>
      <dl className="grid grid-cols-[6rem_1fr] gap-y-2 px-5 pb-5">
        {infos.map(([label, valeur]) => (
          <div key={label} className="contents">
            <dt className="text-gray-500">{label}</dt>
            <dd className="text-gray-900">{valeur}</dd>
          </div>
        ))}
      </dl>
      {e.telephone && (
        <a href={`tel:${e.telephone.replace(/\s/g, "")}`}
          className="mt-auto border-t border-gray-200 py-3 text-center font-semibold text-[#1b5e3b] hover:bg-green-50">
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
          <h1 className="text-3xl font-bold md:text-4xl">Écoles de la commune</h1>
          <p className="mt-3 max-w-2xl text-green-50">
            Les établissements scolaires de Thion, du préscolaire au secondaire.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-4">
        <nav aria-label="Niveaux" className="mt-6 flex flex-wrap gap-3">
          {niveaux.map((n) => (
            <a key={n.id} href={`#${n.id}`}
              className="rounded-md border border-gray-200 bg-white px-4 py-2 font-medium hover:border-[#1b5e3b]">
              {n.titre}
              <span className="ml-2 rounded-full bg-gray-100 px-2 text-sm">
                {ecoles.filter((e) => e.niveau === n.id).length}
              </span>
            </a>
          ))}
        </nav>

        {niveaux.map((n) => {
          const liste = ecoles.filter((e) => e.niveau === n.id);
          return (
            <section key={n.id} id={n.id} className="mt-10 scroll-mt-6">
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">{n.titre}</h2>
              {liste.length === 0 ? (
                <p className="rounded-lg border border-dashed border-gray-300 bg-white p-6 text-gray-600">
                  Aucune école enregistrée pour le moment.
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