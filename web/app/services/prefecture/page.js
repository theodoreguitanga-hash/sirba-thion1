import { prefecture, missions, demarches } from "@/data/prefecture";

export const metadata = { title: "Préfecture de Thion" };

export default function Page() {
  const contact = [["Préfet", prefecture.prefet], ["Adresse", prefecture.lieu], ["Horaires", prefecture.horaires]];
  return (
    <main className="min-h-screen bg-gray-50 pb-16">
      <header className="border-b-4 border-[#d9a926] bg-[#1b5e3b] text-white">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <h1 className="text-3xl font-bold md:text-4xl">Préfecture de Thion</h1>
          <p className="mt-3 text-green-50">L'administration de l'État au niveau du département.</p>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-8 px-4 pt-10 lg:grid-cols-[2fr_1fr]">
        <div>
          <h2 className="mb-4 text-2xl font-semibold">Rôle</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {missions.map((m) => (
              <div key={m.titre} className="rounded-xl border-t-4 border-[#1b5e3b] bg-white p-5 shadow-sm">
                <h3 className="text-lg font-semibold">{m.titre}</h3>
                <p className="mt-2 text-gray-600">{m.texte}</p>
              </div>
            ))}
          </div>

          <h2 className="mb-4 mt-10 text-2xl font-semibold">Démarches</h2>
          {demarches.length === 0 ? (
            <p className="rounded-xl border border-dashed border-gray-300 bg-white p-6 text-gray-600">
              La liste des démarches sera publiée après confirmation par la préfecture.
            </p>
          ) : (
            <div className="space-y-4">
              {demarches.map((d) => (
                <details key={d.titre} className="rounded-xl border border-gray-200 bg-white p-5">
                  <summary className="cursor-pointer text-lg font-semibold text-[#1b5e3b]">{d.titre}</summary>
                  <ul className="mt-3 list-disc pl-5 text-gray-700">
                    {d.pieces.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                  <p className="mt-3">Frais : {d.frais}. Délai : {d.delai}.</p>
                </details>
              ))}
            </div>
          )}
        </div>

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
          {prefecture.telephone && (
            <a href={`tel:${prefecture.telephone.replace(/\s/g, "")}`}
              className="mt-5 block rounded-md bg-[#1b5e3b] py-3 text-center font-semibold text-white">
              Appeler la préfecture
            </a>
          )}
        </aside>
      </div>
    </main>
  );
}