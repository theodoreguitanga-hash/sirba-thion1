import { documents } from "@/data/documents";

export default function Page() {
  return (
    <main className="min-h-screen bg-gray-50 pb-16">
      <header className="border-b-4 border-[#d9a926] bg-[#1b5e3b] text-white">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <h1 className="text-4xl font-bold">Documents publics</h1>
          <p className="mt-3">Les documents officiels de la commune de Thion.</p>
        </div>
      </header>

      <ul className="mx-auto mt-8 max-w-6xl space-y-4 px-4">
        {documents.map((d) => (
          <li key={d.titre} className="flex flex-wrap justify-between gap-4 rounded-xl border border-gray-200 bg-white p-5">
            <div>
              <h2 className="font-semibold">{d.titre}</h2>
              <p className="text-sm text-gray-500">{d.annee}</p>
            </div>
            {d.fichier ? (
              <a href={d.fichier} download className="rounded-md bg-[#1b5e3b] px-4 py-2 text-white">Télécharger</a>
            ) : (
              <span className="text-gray-500">Bientôt disponible</span>
            )}
          </li>
        ))}
      </ul>
    </main>
  );
}