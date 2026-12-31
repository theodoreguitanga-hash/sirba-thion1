const sites = [
  { titre: "Site à ajouter", texte: "Nom, village, histoire et conseils de visite." },
  { titre: "Fête ou tradition à ajouter", texte: "Période, lieu et déroulement." },
];

export default function Page() {
  return (
    <main className="min-h-screen bg-gray-50 pb-16">
      <header className="border-b-4 border-[#d9a926] bg-[#1b5e3b] text-white">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <h1 className="text-4xl font-bold">Sites touristiques</h1>
          <p className="mt-3">Les lieux à découvrir dans la commune.</p>
        </div>
      </header>

      <ul className="mx-auto mt-8 grid max-w-6xl gap-5 px-4 md:grid-cols-2">
        {sites.map((s) => (
          <li key={s.titre} className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <div className="flex h-44 items-center justify-center bg-green-50 text-[#1b5e3b]">Photo à venir</div>
            <div className="p-6">
              <h2 className="text-xl font-semibold text-[#1b5e3b]">{s.titre}</h2>
              <p className="mt-2 text-gray-600">{s.texte}</p>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}