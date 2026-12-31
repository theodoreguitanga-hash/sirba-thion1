import { hotels } from "@/data/hotels";

export const metadata = { title: "Hôtels et auberges à Thion" };

function Hotel({ h }) {
  return (
    <li className="grid overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm md:grid-cols-[18rem_1fr_14rem]">
      {h.photo ? (
        <img src={h.photo} alt={h.nom} className="h-56 w-full object-cover md:h-full" />
      ) : (
        <div className="flex h-56 flex-col items-center justify-center gap-2 bg-green-50 text-[#1b5e3b] md:h-full">
          <svg viewBox="0 0 24 24" className="h-14 w-14" fill="none" stroke="currentColor"
            strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 18v-7h18v7M3 15h18M3 18v2m18-2v2M5 11V6h14v5M8 11V9h3v2m2 0V9h3v2" />
          </svg>
          <span className="text-sm">Photo à venir</span>
        </div>
      )}

      <div className="p-6">
        <p className="text-sm text-gray-500">{h.type} à {h.village}</p>
        <h2 className="mt-1 text-2xl font-bold text-gray-900">{h.nom}</h2>
        <p className="text-gray-500">{h.adresse}</p>
        {h.exemple && (
          <span className="mt-2 inline-block rounded bg-amber-100 px-2 py-0.5 text-sm text-amber-900">
            Donnée fictive
          </span>
        )}
        <p className="mt-3 text-gray-700">{h.description}</p>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Équipements">
          {h.equipements.map((q) => (
            <li key={q} className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700">{q}</li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col justify-center gap-3 border-t border-gray-200 p-6 md:border-l md:border-t-0 md:text-right">
        <div>
          <p className="text-sm text-gray-500">À partir de</p>
          <p className="text-2xl font-bold text-[#1b5e3b]">{h.tarif || "Sur demande"}</p>
          {h.tarif && <p className="text-sm text-gray-500">par nuit</p>}
        </div>
        {h.chambres && <p className="text-gray-600">{h.chambres} chambres</p>}
        {h.telephone ? (
          <a href={`tel:${h.telephone.replace(/\s/g, "")}`}
            className="rounded-md bg-[#1b5e3b] px-4 py-3 text-center font-semibold text-white hover:bg-[#144a2f]">
            Appeler pour réserver
          </a>
        ) : (
          <p className="rounded-md bg-gray-100 px-4 py-3 text-center text-gray-600">Contact à venir</p>
        )}
      </div>
    </li>
  );
}

export default function Page() {
  return (
    <main className="min-h-screen bg-gray-50 pb-16">
      <header className="border-b-4 border-[#d9a926] bg-[#1b5e3b] text-white">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <h1 className="text-3xl font-bold md:text-4xl">Hôtels et auberges</h1>
          <p className="mt-3 text-green-50">Où dormir lors d'un séjour dans la commune de Thion.</p>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4">
        <p className="mt-8 text-gray-600">
          {hotels.length} hébergement{hotels.length > 1 ? "s" : ""} référencé{hotels.length > 1 ? "s" : ""}
        </p>
        <ul className="mt-4 space-y-5">
          {hotels.map((h) => <Hotel key={h.id} h={h} />)}
        </ul>
      </div>
    </main>
  );
}