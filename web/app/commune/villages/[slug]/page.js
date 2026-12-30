import { Suspense } from "react";
import { notFound } from "next/navigation";
import { villages } from "@/data/villages";

export function generateStaticParams() {
  return villages.map((v) => ({ slug: v.slug }));
}

// Distance à vol d'oiseau en kilomètres
function distance(a, b) {
  const r = Math.PI / 180;
  const h = Math.sin(((b.lat - a.lat) * r) / 2) ** 2 +
    Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(((b.lng - a.lng) * r) / 2) ** 2;
  return (12742 * Math.asin(Math.sqrt(h))).toFixed(1);
}

function Bloc({ titre, texte }) {
  return (
    <section className="mt-6">
      <h2 className="text-2xl font-bold text-[#1b5e3b]">{titre}</h2>
      <p>{texte ?? "À compléter"}</p>
    </section>
  );
}

async function Fiche({ params }) {
  const { slug } = await params;
  const v = villages.find((x) => x.slug === slug);
  if (!v) notFound();
  const autres = villages.filter((x) => x.slug !== v.slug && x.lat && v.lat);

  return (
    <main className="mx-auto max-w-4xl p-6">
      {v.photo && <img src={v.photo} alt={`Village de ${v.nom}`} className="h-64 w-full rounded-xl object-cover" />}
      <h1 className="mt-4 text-3xl font-bold text-[#1b5e3b]">{v.nom}</h1>
      <Bloc titre="Bienvenue" texte={v.bienvenue} />
      <Bloc titre="Histoire" texte={v.histoire} />
      <Bloc titre="Population" texte={v.population} />
      <Bloc titre="Chef actuel" texte={v.chef} />
      <Bloc titre="Anciens chefs" texte={v.anciensChefs.join(", ") || null} />
      <Bloc titre="Économie" texte={v.economie} />
      <Bloc titre="Culture" texte={v.culture} />
      <Bloc titre="Géographie" texte={v.geographie} />
      <Bloc titre="Éducation" texte={v.education} />
      <Bloc titre="Santé" texte={v.sante} />
      <Bloc titre="Distances (à vol d’oiseau)"
        texte={autres.map((x) => `${x.nom} : ${distance(v, x)} km`).join(", ") || null} />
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