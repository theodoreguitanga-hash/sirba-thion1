import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { villages } from "@/data/villages";
import { themes } from "@/data/themes";

export function generateStaticParams() {
  return villages.map((v) => ({ slug: v.slug }));
}

async function Fiche({ params }) {
  const { slug } = await params;
  const v = villages.find((x) => x.slug === slug);
  if (!v) notFound();

  return (
    <main className="mx-auto max-w-4xl p-6">
      <Link href="/commune/villages" className="underline">← Tous les villages</Link>
      <h1 className="mt-6 text-center text-4xl font-bold text-[#1b5e3b]">Bienvenue à {v.nom}</h1>
      <p className="mt-4 whitespace-pre-line text-center text-xl leading-relaxed">
        {v.bienvenue ?? `Chers visiteurs, soyez les bienvenus à ${v.nom} ! Que vous soyez un enfant du village, un voisin, un membre de la diaspora ou un voyageur de passage, notre porte vous est ouverte. Prenez le temps de découvrir notre histoire, nos écoles, notre santé, notre culture et le travail de celles et ceux qui font vivre notre village.`}
      </p>
      <p className="my-8 text-center text-xl">
        <span className="block text-5xl font-bold text-[#d9aa27]">{v.population ?? "À compléter"}</span>
        habitants
      </p>

      <div className="grid gap-4 md:grid-cols-2">
        {themes.map(({ id, titre, Icone }) => {
          const image = v.rubriques?.[id]?.image;
          return (
            <Link key={id} href={`/commune/villages/${v.slug}/${id}`} className="overflow-hidden rounded-2xl shadow-lg">
              {image ? (
                <img src={image} alt="" className="h-52 w-full object-cover" />
              ) : (
                <span className="flex h-52 items-center justify-center bg-green-100 text-[#1b5e3b]"><Icone size={72} aria-hidden /></span>
              )}
              <strong className="block bg-[#1b5e3b] p-4 text-center text-xl text-white">{titre} →</strong>
            </Link>
          );
        })}
      </div>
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