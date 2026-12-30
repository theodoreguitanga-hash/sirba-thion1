import PageCommune from "@/components/PageCommune";
import { maire } from "@/data/commune";

export default function Page() {
  return <PageCommune titre="Mot du maire" contenu={maire} />;
}
