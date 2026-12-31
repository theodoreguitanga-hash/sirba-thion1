import { operateurs, couverture } from "@/data/reseaux";

export const metadata = { title: "Réseaux mobiles à Thion" };

const styles = {
  Bonne: "bg-green-100 text-green-900",
  Moyenne: "bg-amber-100 text-amber-900",
  Faible: "bg-red-100 text-red-900",
  Aucune: "bg-gray-800 text-white",
};

export default function Page() {
  return (
    <main className="min-h-screen bg-gray-50 pb-16">
      <header className="border-b-4 border-[#d9a926] bg-[#1b5e3b] text-white">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <h1 className="text-3xl font-bold md:text-4xl">Réseaux téléphoniques et internet</h1>
          <p className="mt-3 text-green-50">Les opérateurs et la qualité du réseau dans la commune.</p>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4">
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {operateurs.map((o) => (
            <li key={o.id} style={{ borderTopColor: o.couleur }}
              className="rounded-xl border-t-4 bg-white p-5 shadow-sm">
              <h2 className="text-lg font-semibold">{o.nom}</h2>
              <p className="text-gray-600">Opérateur mobile</p>
            </li>
          ))}
        </ul>

        <h2 className="mb-4 mt-10 text-2xl font-semibold">Couverture par village</h2>
        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
          <table className="w-full min-w-[32rem] text-left">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-4">Village</th>
                {operateurs.map((o) => <th key={o.id} className="p-4">{o.nom}</th>)}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {couverture.map((c) => (
                <tr key={c.village}>
                  <th className="p-4 font-medium">{c.village}</th>
                  {operateurs.map((o) => (
                    <td key={o.id} className="p-4">
                      <span className={`rounded-full px-3 py-1 text-sm ${styles[c[o.id]] ?? "bg-gray-100 text-gray-700"}`}>
                        {c[o.id]}
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-gray-500">
          La qualité varie selon le lieu et le moment. Ces indications ne sont pas des mesures officielles.
        </p>
      </div>
    </main>
  );
}