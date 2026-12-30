"use client";
import { useState } from "react";
import { villages } from "@/data/documents";

export default function Page() {
  const [choisi, setChoisi] = useState(villages[0]);
  const { nom, lat, lng } = choisi;
  const carte = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - 0.1},${lat - 0.07},${lng + 0.1},${lat + 0.07}&layer=mapnik&marker=${lat},${lng}`;

  return (
    <main className="min-h-screen bg-gray-50 pb-16">
      <header className="border-b-4 border-[#d9a926] bg-[#1b5e3b] text-white">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <h1 className="text-4xl font-bold">Carte de la commune</h1>
          <p className="mt-3">Choisissez un village pour le situer.</p>
        </div>
      </header>

      <div className="mx-auto mt-8 grid max-w-6xl gap-5 px-4 lg:grid-cols-[16rem_1fr]">
        <ul className="space-y-2">
          {villages.map((v) => (
            <li key={v.nom}>
              <button
                onClick={() => setChoisi(v)}
                className={`w-full rounded-md border p-3 text-left font-medium ${
                  v.nom === nom ? "border-[#1b5e3b] bg-[#1b5e3b] text-white" : "border-gray-200 bg-white"
                }`}
              >
                {v.nom}
              </button>
            </li>
          ))}
        </ul>
        <iframe title={`Carte de ${nom}`} src={carte} className="h-[32rem] w-full rounded-xl border border-gray-200" />
      </div>
    </main>
  );
}