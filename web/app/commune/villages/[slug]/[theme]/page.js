import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { villages } from "@/data/villages";
import { themes } from "@/data/themes";

export function generateStaticParams() {
  return villages.flatMap((v) => themes.map((t) => ({ slug: v.slug, theme: t.id })));
}

function Liste({ titre, elements }) {
  if (!elements?.length) return null;
  return (
    <section className="mt-6">
      <h2 className="text-2xl font-bold text-[#1b5e3b]">{titre}</h2>
      <ul className="list-disc pl-6">{elements.map((e) => <li key={e}>{e}</li>)}</ul>
    </section>
  );
}

async function Detail({ params }) {
  const { slug, theme } = await params;
  const v = villages.find((x) => x.slug === slug);
  const t = themes.find((x) => x.id === theme);
  if (!v || !t) notFound();
  const r = v.rubriques?.[theme];

  return (
    <main className="mx-auto max-w-4xl p-6 text-lg">
      <Link href={`/commune/villages/${slug}`} className="underline">← Retour à {v.nom}</Link>
      <h1 className="my-4 text-3xl font-bold text-[#1b5e3b]">{t.titre} à {v.nom}</h1>
      {!r && <p>Ce chapitre s’écrira bientôt avec les habitants.</p>}
      {r?.image && <img src={r.image} alt={r.nom ?? t.titre} className="max-h-96 w-full rounded-2xl object-cover" />}
      {r?.nom && <h2 className="mt-4 text-2xl font-bold">{r.nom}</h2>}
      {r?.creation && <p>Création : {r.creation}</p>}
      {r?.texte && <p className="mt-3 whitespace-pre-line">{r.texte}</p>}
      {r?.contact && <p className="mt-3">Contact : <a href={`tel:${r.contact}`} className="underline">{r.contact}</a></p>}
      <Liste titre="Formations organisées" elements={r?.formations} />
      <Liste titre="Personnel, hier et aujourd’hui" elements={r?.personnel} />
    </main>
  );
}

export default function Page({ params }) {
  return (
    <Suspense fallback={<p className="p-6">Chargement...</p>}>
      <Detail params={params} />
    </Suspense>
  );
}