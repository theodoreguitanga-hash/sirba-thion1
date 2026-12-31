"use client";
import { useState } from "react";
import { articles } from "@/data/actualites";

function Image({ a, className }) {
  return a.image ? (
    <img src={a.image} alt="" className={`w-full object-cover ${className}`} />
  ) : (
    <div className={`flex items-center justify-center bg-[#1b5e3b] font-semibold text-white/70 ${className}`}>
      {a.categorie}
    </div>
  );
}

function Meta({ a }) {
  return (
    <p className="text-sm text-gray-500">
      <span className="font-semibold text-[#1b5e3b]">{a.categorie}</span>, {a.date}
    </p>
  );
}

export default function Page() {
  const [categorie, setCategorie] = useState("Toutes");
  const categories = ["Toutes", ...new Set(articles.map((a) => a.categorie))];
  const liste = articles.filter((a) => categorie === "Toutes" || a.categorie === categorie);
  const [une, ...autres] = liste;

  return (
    <main className="min-h-screen bg-white pb-16">
      <div className="mx-auto max-w-6xl px-4">
        <h1 className="border-b-4 border-[#1b5e3b] pb-4 pt-10 text-4xl font-bold">Actualités</h1>

        <div className="flex flex-wrap gap-2 py-4">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategorie(c)}
              className={`rounded-full border px-4 py-2 text-sm ${
                categorie === c ? "border-[#1b5e3b] bg-[#1b5e3b] text-white" : "border-gray-300"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {une && (
          <article className="grid gap-6 lg:grid-cols-2">
            <Image a={une} className="h-72 rounded-lg" />
            <div>
              <Meta a={une} />
              <h2 className="mt-2 text-3xl font-bold">{une.titre}</h2>
              <p className="mt-3 text-lg text-gray-600">{une.resume}</p>
            </div>
          </article>
        )}

        <ul className="mt-10 grid gap-8 border-t border-gray-200 pt-8 md:grid-cols-3">
          {autres.map((a) => (
            <li key={a.id}>
              <Image a={a} className="h-44 rounded-lg" />
              <div className="mt-3"><Meta a={a} /></div>
              <h3 className="mt-1 text-lg font-semibold">{a.titre}</h3>
              <p className="mt-1 text-gray-600">{a.resume}</p>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}