import Media from "./Media";

export default function PageCommune({ titre, contenu }) {
  const liste = Array.isArray(contenu) ? contenu : [contenu];
  const remplis = liste.filter((c) => c.corps || c.media || c.nom);
  return (
    <main className="mx-auto max-w-4xl p-6">
      <h1 className="mb-6 rounded-xl bg-[#1b5e3b] p-6 text-3xl font-bold text-white">{titre}</h1>
      {remplis.length === 0 && <p className="text-lg">Ces informations sont en cours de collecte auprès de la commune.</p>}
      {remplis.map((c, i) => (
        <article key={i} className="mb-6">
          {c.media && <Media src={c.media} titre={c.nom || titre} className="mb-3 max-h-96 w-full rounded-xl" />}
          {c.nom && <h2 className="text-2xl font-bold text-[#1b5e3b]">{c.nom}</h2>}
          <p className="font-semibold">{[c.type, c.categorie, c.localisation, c.classement].filter(Boolean).join(", ")}</p>
          <p className="whitespace-pre-line text-lg">{c.corps || c.description}</p>
          {c.date && <p className="text-gray-600">Date : {c.date}</p>}
        </article>
      ))}
    </main>
  );
}
