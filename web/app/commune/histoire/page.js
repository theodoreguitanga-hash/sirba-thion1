import PageCommune from "@/components/PageCommune";
import { histoire } from "@/data/commune";

export default function Page() {
  return <PageCommune titre="Histoire de la commune" contenu={histoire} />;
}
