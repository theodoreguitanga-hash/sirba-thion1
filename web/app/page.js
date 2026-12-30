import Media from "@/components/Media";
import AccueilSuite from "@/components/AccueilSuite";
import { photos, contacts, liens, reunion } from "@/data/accueil";

function Defile({ children, lent }) {
  return (
    <div className="bande overflow-hidden">
      <div className={`defile flex w-max ${lent ? "lent" : ""}`}>
        <div className="flex shrink-0">{children}</div>
        <div className="copie flex shrink-0" aria-hidden="true">{children}</div>
      </div>
    </div>
  );
}

const titre = "mb-3 text-2xl font-bold text-[#1b5e3b]";

export default function Accueil() {
  return (
    <main>
      <h1 className="bg-[#1b5e3b] py-4 text-3xl font-bold text-white">
        <Defile>
          <span className="min-w-[100vw] whitespace-nowrap px-6 text-center">Bienvenue dans la commune de Thion
            Décrouvrez plus de cette belle commune
          </span>
        </Defile>
      </h1>
      <div className="bg-[#d9aa27] py-3 text-xl font-bold">
        <Defile>
          <span className="min-w-[100vw] whitespace-nowrap px-6 text-center">BIALIBIALA Thion Commune dogouni Li tié ti po pamankianli</span>
        </Defile>
      </div>

      <label className="m-3 flex justify-end gap-2">
        <input id="pause" type="checkbox" /> Arrêter le défilement
      </label>

      <Defile lent>
        {[...photos, ...photos].map((p, i) => (
          <figure key={i} className="w-80 shrink-0 pr-4">
            <Media src={p.image} titre={p.titre} className="h-52 w-full rounded-xl" />
            <figcaption className="py-2 text-center">{p.titre}</figcaption>
          </figure>
        ))}
      </Defile>

      <AccueilSuite />
      <div className="mx-auto grid max-w-5xl gap-8 p-6 md:grid-cols-2">
        <section>
          <h2 className={titre}>Liens utiles</h2>
          {liens.map(([nom, url]) => (
            <a key={url} href={url} target="_blank" rel="noreferrer" className="block py-1 underline">{nom}</a>
          ))}
        </section>
        <section>
          <h2 className={titre}>Contacts de la commune</h2>
          <p>Téléphone : {contacts.telephone ?? "À compléter"}</p>
          <p>E-mail : {contacts.email ? <a href={`mailto:${contacts.email}`} className="underline">{contacts.email}</a> : "À compléter"}</p>
          <p>Facebook : {contacts.facebook ? <a href={contacts.facebook} className="underline">Page de la commune</a> : "À compléter"}</p>
        </section>
      </div>
    </main>
  );
}