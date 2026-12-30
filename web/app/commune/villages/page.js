import Link from "next/link";
import { ImageIcon } from "lucide-react";
import { villages } from "@/data/villages";

export default function Villages() {
  return (
    <main className="mx-auto max-w-5xl p-6">
      <h1 className="mb-4 text-3xl font-bold text-[#1b5e3b]">Villages de la commune</h1>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {villages.map((v) => (
          <Link key={v.slug} href={`/commune/villages/${v.slug}`} className="overflow-hidden rounded-xl border text-center">
            {v.photo ? (
              <img src={v.photo} alt={`Village de ${v.nom}`} className="h-32 w-full object-cover" />
            ) : (
              <span className="flex h-32 items-center justify-center bg-green-50"><ImageIcon aria-hidden size={40} /></span>
            )}
            <strong className="block p-3 text-lg">{v.nom}</strong>
          </Link>
        ))}
      </div>
    </main>
  );
}