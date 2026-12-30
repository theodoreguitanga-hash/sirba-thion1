const elements = [
  { titre: "Mil et sorgho", texte: "Céréales de saison des pluies." },
  { titre: "Maïs", texte: "Céréale de saison des pluies." },
  { titre: "Niébé et arachide", texte: "Légumineuses et culture de rente." },
  { titre: "Maraîchage", texte: "Légumes de saison sèche, près des points d'eau." },
];

export default function Page() {
  return (
    <main className="min-h-screen bg-gray-50 pb-16">
      <header className="border-b-4 border-[#d9a926] bg-[#1b5e3b] text-white">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <h1 className="text-4xl font-bold">Cultures agricoles</h1>
          <p className="mt-3">Les principales cultures de la commune.</p>
        </div>
      </header>

      <ul className="mx-auto mt-8 grid max-w-6xl gap-5 px-4 md:grid-cols-2 lg:grid-cols-3">
        {elements.map((e) => (
          <li key={e.titre} className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-[#1b5e3b]">{e.titre}</h2>
            <p className="mt-2 text-gray-600">{e.texte}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}