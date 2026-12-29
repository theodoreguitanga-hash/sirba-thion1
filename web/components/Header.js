"use client";
import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, Search } from "lucide-react";

const menu = [
  { nom: "Accueil", lien: "/" },
  { nom: "La commune", sous: [
    ["Histoire de la commune", "/commune/histoire"],
    ["Culture et traditions", "/commune/culture"],
    ["Villages", "/commune/villages"],
    ["Patrimoine culturel", "/commune/patrimoine"],
    ["Galerie photo/vidéo", "/commune/galerie"],
    ["Mot du maire", "/commune/mot-du-maire"],
  ] },
  { nom: "Services", sous: [
    ["Mairie", "/services/mairie"],
    ["Préfecture", "/services/prefecture"],
    ["Écoles", "/services/ecoles"],
    ["Centres de santé", "/services/sante"],
    ["Banques", "/services/banques"],
    ["Sécurité", "/services/securite"],
    ["Justice", "/services/justice"],
    ["Hôtels", "/services/hotels"],
    ["Réseaux", "/services/reseaux"],
  ] },
  { nom: "Actualités", lien: "/actualites" },
  { nom: "Projets", lien: "/projets" },
  { nom: "Développement local", sous: [
    ["Activités économiques", "/developpement/economie"],
    ["Sites touristiques", "/developpement/tourisme"],
    ["Cultures agricoles", "/developpement/agriculture"],
    ["Indicateurs", "/developpement/indicateurs"],
    ["Opportunités d’investissement", "/developpement/investissement"],
  ] },
  { nom: "Carte", lien: "/carte" },
  { nom: "Documents", lien: "/documents" },
];

export default function Header() {
  const [mobile, setMobile] = useState(false);
  const [ouvert, setOuvert] = useState(null);
  const fermer = () => { setMobile(false); setOuvert(null); };
  const style = "flex w-full items-center gap-1 px-3 py-4 font-semibold uppercase";

  return (
    <header>
      <div className="flex flex-wrap items-center justify-between gap-3 p-4">
        <Link href="/" onClick={fermer} className="flex items-center gap-3">
          <span className="h-14 w-14 rounded-full bg-[linear-gradient(135deg,#c8102e_33%,#009e49_33%_66%,#fcd116_66%)]" />
          <span>
            <strong className="block text-xl text-[#1b5e3b]">PLATEFORME DU SIRBA</strong>
            <span className="text-gray-600">Commune de Thion</span>
          </span>
        </Link>
        <label className="flex items-center gap-2 rounded-lg bg-gray-100 px-3 py-2">
          <Search size={18} />
          <input type="search" placeholder="Rechercher..." aria-label="Rechercher" className="bg-transparent" />
        </label>
      </div>

      <nav className="bg-[#d9aa27] px-2 text-black">
        <button onClick={() => setMobile(!mobile)} className="flex items-center gap-2 p-3 font-bold lg:hidden">
          <Menu /> Menu
        </button>
        <ul className={`${mobile ? "block" : "hidden"} lg:flex lg:flex-wrap`}>
          {menu.map((m) => (
            <li key={m.nom} className="relative">
              {m.sous ? (
                <>
                  <button className={style} aria-expanded={ouvert === m.nom}
                    onClick={() => setOuvert(ouvert === m.nom ? null : m.nom)}>
                    {m.nom} <ChevronDown size={18} />
                  </button>
                  {ouvert === m.nom && (
                    <ul className="left-0 z-50 min-w-72 bg-[#1b5e3b] text-white lg:absolute">
                      {m.sous.map(([nom, lien]) => (
                        <li key={lien}>
                          <Link href={lien} onClick={fermer} className="block px-6 py-3 hover:underline">{nom}</Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              ) : (
                <Link href={m.lien} onClick={fermer} className={style}>{m.nom}</Link>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}