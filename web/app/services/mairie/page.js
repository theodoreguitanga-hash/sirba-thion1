import { mairie, demarches } from "@/data/mairie";

export const metadata = { title: "Mairie de Thion" };

export default function Page() {
  const contact = [["Président de la délégation spéciale", mairie.responsable], ["Adresse", mairie.lieu], ["Horaires", mairie.horaires]];
  return (
    <main className="min-h-screen bg-gray-50 pb-16">
      <header className="border-b-4 border-[#d9a926] bg-[#1b5e3b] text-white">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <h1 className="text-3xl font-bold md:text-4xl">Mairie de Thion</h1>
          <p className="mt-3 text-green-50">Vos démarches d'état civil et les contacts de la commune.</p>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-8 px-4 pt-10 lg:grid-cols-[2fr_1fr]">
        <section>
          <h2 className="mb-4 text-2xl font-semibold">État civil</h2>
          <div className="space-y-4">
            {demarches.map((d) => (
              <details key={d.titre} className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                <summary className="cursor-pointer text-lg font-semibold text-[#1b5e3b]">{d.titre}</summary>
                <p className="mt-4 font-medium">Pièces à fournir</p>
                <ul className="mt-1 list-disc pl-5 text-gray-700">
                  {d.pieces.map((p) => <li key={p}>{p}</li>)}
                </ul>
                <p className="mt-4"><span className="text-gray-500">Coût :</span> {d.cout}</p>
                <p><span className="text-gray-500">Délai :</span> {d.delai}</p>
              </details>
            ))}
          </div>
        </section>

        <aside className="h-fit rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold">Contact</h2>
          <dl className="mt-4 space-y-3">
            {contact.map(([label, valeur]) => (
              <div key={label}>
                <dt className="text-sm text-gray-500">{label}</dt>
                <dd className="font-medium">{valeur}</dd>
              </div>
            ))}
          </dl>
          {mairie.telephone && (
            <a href={`tel:${mairie.telephone.replace(/\s/g, "")}`}
              className="mt-5 block rounded-md bg-[#1b5e3b] py-3 text-center font-semibold text-white">
              Appeler la mairie
            </a>
          )}
        </aside>
      </div>
    </main>
  );
}