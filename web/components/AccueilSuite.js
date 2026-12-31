import Media from "@/components/Media";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { CloudSun, Map } from "lucide-react";
import { projets } from "@/data/projets";

const titre = "mb-3 text-2xl font-bold text-[#1b5e3b]";

async function Meteo() {
  "use cache";
  cacheLife({ revalidate: 300 });
  let meteo = null;
  const cle = process.env.OPENWEATHER_KEY;
  if (cle) {
    try {
      const r = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=13.065&lon=-0.315&units=metric&lang=fr&appid=${cle}`);
      if (r.ok) meteo = await r.json();
    } catch {}
  }
  return (
    <p className="flex items-center gap-2 text-xl">
      <CloudSun aria-hidden />
      {meteo ? `${Math.round(meteo.main.temp)} °C, ${meteo.weather[0].description}` : "Météo bientôt disponible"}
    </p>
  );
}

export default function AccueilSuite() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 p-6">
      <section>
        <h2 className={titre}>Projets phares</h2>
        {projets.length === 0 && <p>Informations bientôt disponibles.</p>}
        <div className="grid gap-4 md:grid-cols-3">
            {projets.slice(0, 3).map((x, i) => ({ ...x, nom: x.nom ?? x.titre, cle: i })).map((p) => (
                <article key={p.cle} className="rounded-xl border p-3">
                     <Media src={p.media} titre={p.nom} className="h-40 w-full rounded-lg" />
                     <h3 className="mt-2 font-bold">{p.nom}</h3>
                     <p>{p.village} : {p.statut}</p>
                     <p>{p.texte}</p>
                     <progress max="100" value={p.avancement} className="w-full accent-[#1b5e3b]" />
                     <p>{p.avancement} % réalisé</p>
                </article>
            ))}
        </div>
      </section>

      <section>
        <h2 className={titre}>Démarches les plus demandées</h2>
        {["Certificat de résidence", "Légalisation", "Autorisation"].map((d) => (
          <Link key={d} href="/services/mairie" className="mb-2 block rounded-lg border p-3 font-bold">{d}</Link>
        ))}
      </section>

      <section className="flex flex-wrap items-center justify-between gap-4">
        <Meteo />
        <Link href="/carte" className="flex items-center gap-2 rounded-lg bg-[#1b5e3b] p-4 font-bold text-white">
          <Map aria-hidden /> Voir la carte de la commune
        </Link>
      </section>

      <section>
        <h2 className={titre}>Message de la commune</h2>
        <p>Message à recueillir auprès de la mairie.</p>
      </section>
    </div>
  );
}