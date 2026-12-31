"use client";
import { useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { villages } from "@/data/villages";
import { services } from "@/data/services";
import { actualites } from "@/data/actualites";
import { documents } from "@/data/documents";
import { projets } from "@/data/projets";

const pages = [
  ["Histoire de la commune", "/commune/histoire"],
  ["Culture et traditions", "/commune/culture"],
  ["Villages", "/commune/villages"],
  ["Mot du maire", "/commune/mot-du-maire"],
  ["Mairie", "/services/mairie"],
  ["Préfecture", "/services/prefecture"],
  ["Écoles", "/services/ecoles"],
  ["Centres de santé", "/services/sante"],
  ["Sécurité", "/services/securite"],
  ["Justice", "/services/justice"],
  ["Banques", "/services/banques"],
  ["Hôtels", "/services/hotels"],
  ["Actualités", "/actualites"],
  ["Projets", "/projets"],
  ["Carte", "/carte"],
  ["Documents", "/documents"],
];

const index = [
  ...pages,
  ...villages.map((v) => [v.nom, `/commune/villages/${v.slug}`]),
  ...services.map((s) => [s.nom, `/services/${s.categorie}`]),
  ...actualites.map((a) => [a.titre, "/actualites"]),
  ...documents.map((d) => [d.titre, "/documents"]),
  ...projets.map((p) => [p.nom ?? p.titre ?? "Projet", "/projets"]),
];

const simple = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export default function Recherche() {
  const [mot, setMot] = useState("");
  const resultats = mot.trim()
    ? index.filter(([nom]) => simple(nom).includes(simple(mot.trim()))).slice(0, 8)
    : [];

  return (
    <div className="relative w-full sm:w-80">
      <label className="flex items-center gap-2 rounded-lg bg-gray-100 px-3 py-2">
        <Search size={18} aria-hidden />
        <input type="search" value={mot} onChange={(e) => setMot(e.target.value)}
          placeholder="Rechercher..." aria-label="Rechercher" className="w-full bg-transparent" />
      </label>
      {mot.trim() && (
        <ul className="absolute z-50 w-full rounded-lg border bg-white shadow-lg">
          {resultats.map(([nom, lien]) => (
            <li key={nom + lien}>
              <Link href={lien} onClick={() => setMot("")} className="block px-4 py-2 hover:bg-green-50">{nom}</Link>
            </li>
          ))}
          {resultats.length === 0 && <li className="px-4 py-2">Aucun résultat</li>}
        </ul>
      )}
    </div>
  );
}