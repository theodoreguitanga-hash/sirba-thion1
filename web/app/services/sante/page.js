import { centres } from "@/data/sante";

export const metadata = { title: "Centres de santé à Thion" };

export default function Page() {
  return (
    <main className="min-h-screen bg-gray-50 pb-16">
      <header className="border-b-4 border-[#d9a926] bg-[#1b5e3b] text-white">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <h1 className="text-3xl font-bold md:text-4xl">Santé</h1>
          <p className="mt-3 text-green-50">Les centres de santé et pharmacies de la commune.</p>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4">
        <p className="mt-8 rounded-md border-l-4 border-red-600 bg-red-50 p-4 font-semibold text-red-900">
          Urgence : rendez-vous au centre de santé le plus proche ou appelez les pompiers au{" "}
          <a href="tel:18" className="underline">18</a>.
        </p>

        <ul className="mt-6 grid gap-5 md:grid-cols-2">
          {centres.map((c) => (
            <li key={c.id} className="flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
              <div className="flex items-start gap-4 p-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-[#1b5e3b] text-3xl text-white" aria-hidden="true">+</span>
                <div>
                  <p className="text-sm text-gray-500">{c.type} à {c.village}</p>
                  <h2 className="text-xl font-semibold text-gray-900">{c.nom}</h2>
                  {c.exemple && (
                    <span className="mt-1 inline-block rounded bg-amber-100 px-2 py-0.5 text-sm text-amber-900">
                      Donnée fictive
                    </span>
                  )}
                </div>
              </div>
              <dl className="grid grid-cols-[6rem_1fr] gap-y-2 px-5">
                <dt className="text-gray-500">Horaires</dt><dd>{c.horaires}</dd>
                <dt className="text-gray-500">Garde</dt><dd>{c.garde}</dd>
              </dl>
              <ul className="flex flex-wrap gap-2 p-5" aria-label="Services">
                {c.services.map((s) => (
                  <li key={s} className="rounded-full bg-green-50 px-3 py-1 text-sm text-[#1b5e3b]">{s}</li>
                ))}
              </ul>
              {c.telephone && (
                <a href={`tel:${c.telephone.replace(/\s/g, "")}`}
                  className="mt-auto border-t border-gray-200 py-3 text-center font-semibold text-[#1b5e3b] hover:bg-green-50">
                  Appeler le {c.telephone}
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}