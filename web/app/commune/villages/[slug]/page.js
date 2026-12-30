import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { villages } from "@/data/villages";

export function generateStaticParams() {
  return villages.map((v) => ({ slug: v.slug }));
}

// Distance à vol d’oiseau en kilomètres
function distance(a, b) {
  const r = Math.PI / 180;
  const h = Math.sin(((b.lat - a.lat) * r) / 2) ** 2 +
    Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(((b.lng - a.lng) * r) / 2) ** 2;
  return (12742 * Math.asin(Math.sqrt(h))).toFixed(1);
}

async function Fiche({ params }) {
  const { slug } = await params;
  const i = villages.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const v = villages[i];
  const distances = villages
    .filter((x) => x !== v && x.lat && v.lat)
    .map((x) => `${x.nom} : ${distance(v, x)} km`).join(", ");
  const blocs = [
    ["Bienvenue", v.bienvenue], ["Histoire", v.histoire], ["Population", v.population],
    ["Chef actuel", v.chef], ["Anciens chefs", v.anciensChefs.join(", ")],
    ["Économie", v.economie], ["Culture", v.culture], ["Géographie", v.geographie],
    ["Éducation", v.education], ["Santé", v.sante], ["Distances à vol d’oiseau", distances],
  ].filter(([, texte]) => texte);

  return (
    <main className="mx-auto max-w-4xl p-6">
      <Link href="/commune/villages" className="underline">← Tous les villages</Link>
      {v.photo && <img src={v.photo} alt={`Village de ${v.nom}`} className="mt-3 h-64 w-full rounded-xl object-cover" />}
      <h1 className="mt-3 rounded-xl bg-[#1b5e3b] p-6 text-3xl font-bold text-white">{v.nom}</h1>
      {blocs.length === 0 && <p className="mt-6 text-lg">Les informations sur ce village sont en cours de collecte.</p>}
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {blocs.map(([titre, texte]) => (
          <section key={titre} className="rounded-xl border p-4">
            <h2 className="text-xl font-bold text-[#1b5e3b]">{titre}</h2>
            <p>{texte}</p>
          </section>
        ))}
      </div>
      <nav className="mt-8 flex justify-between font-bold">
        {villages[i - 1] ? <Link href={`/commune/villages/${villages[i - 1].slug}`}>← {villages[i - 1].nom}</Link> : <span />}
        {villages[i + 1] && <Link href={`/commune/villages/${villages[i + 1].slug}`}>{villages[i + 1].nom} →</Link>}
      </nav>
    </main>
  );
}

export default function Page({ params }) {
  return (
    <Suspense fallback={<p className="p-6">Chargement...</p>}>
      <Fiche params={params} />
    </Suspense>
  );
}