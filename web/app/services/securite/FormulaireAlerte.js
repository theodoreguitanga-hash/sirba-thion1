"use client";
import { useState } from "react";

const API = process.env.NEXT_PUBLIC_API_URL;
const champ = "mt-1 w-full rounded-md border border-gray-300 p-3";

export default function FormulaireAlerte() {
  const [etat, setEtat] = useState("");

  async function envoyer(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!API) return setEtat("Envoi pas encore activé : votre alerte n'a PAS été transmise. En cas de danger, appelez le 17 ou le 16.");
    setEtat("Envoi en cours…");
    try {
      const rep = await fetch(`${API}/alertes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!rep.ok) throw new Error();
      form.reset();
      setEtat("Alerte reçue. Elle sera vérifiée avant toute publication.");
    } catch {
      setEtat("Échec : votre alerte n'a pas été transmise. En cas de danger, appelez le 17 ou le 16.");
    }
  }

  return (
    <form onSubmit={envoyer} className="space-y-4 rounded-xl border border-gray-200 bg-white p-6">
      <label className="block">Type
        <select name="type" required className={champ}>
          <option>Incendie</option>
          <option>Inondation</option>
          <option>Accident</option>
          <option>Vol ou agression</option>
          <option>Personne ou animal disparu</option>
          <option>Autre</option>
        </select>
      </label>
      <label className="block">Village ou lieu
        <input name="lieu" required maxLength={100} className={champ} />
      </label>
      <label className="block">Que s'est-il passé ?
        <textarea name="description" required maxLength={500} rows={4} className={champ} />
      </label>
      <label className="block">Votre téléphone (facultatif, non publié)
        <input name="telephone" type="tel" maxLength={20} className={champ} />
      </label>
      <button className="w-full rounded-md bg-[#1b5e3b] py-3 font-semibold text-white hover:bg-[#144a2f]">
        Envoyer l'alerte
      </button>
      <p role="status" className="font-medium text-gray-800">{etat}</p>
    </form>
  );
}