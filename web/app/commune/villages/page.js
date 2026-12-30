"use client";
import { useState } from "react";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { villages } from "@/data/villages";

const simple = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export default function Villages() {
  const [mot, setMot] = useState("");
  const liste = villages.filter((v) => simple(v.nom).includes(simple(mot.trim())));
  const lettres = [...new Set(liste.map((v) => v.nom[0]))];

  return (
    <main className="mx-auto max-w-5xl p-6">
      <h1 className="text-3xl font-bold text-[#1b5e3b]">Les {villages.length} villages de Thion</h1>
      <input type="search" value={mot} onChange={(e) => setMot(e.target.value)}
        placeholder="Chercher mon village..." aria-label="Chercher un village"
        className="my-4 w-full rounded-lg border-2 border-[#1b5e3b] p-3 text-lg" />
      {liste.length === 0 && <p>Aucun village trouvé.</p>}
      {lettres.map((l) => (
        <section key={l} className="mb-6">
          <h2 className="mb-2 border-b-4 border-[#d9aa27] text-2xl font-bold">{l}</h2>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {liste.filter((v) => v.nom[0] === l).map((v) => (
              <Link key={v.slug} href={`/commune/villages/${v.slug}`}
                className="overflow-hidden rounded-xl border-2 border-green-100 text-center hover:border-[#1b5e3b]">
                {v.photo ? (
                  <img src={v.photo} alt={`Village de ${v.nom}`} className="h-28 w-full object-cover" />
                ) : (
                  <span className="flex h-28 items-center justify-center bg-green-50 text-[#1b5e3b]"><MapPin size={36} aria-hidden /></span>
                )}
                <strong className="block p-3 text-lg">{v.nom}</strong>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}