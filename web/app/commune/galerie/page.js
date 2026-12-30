import PageCommune from "@/components/PageCommune";
import { galerie } from "@/data/commune";

export default function Page() {
  return <PageCommune titre="Galerie photo et vidéo" contenu={galerie} />;
}
