import PageCommune from "@/components/PageCommune";
import { patrimoine } from "@/data/commune";

export default function Page() {
  return <PageCommune titre="Patrimoine culturel" contenu={patrimoine} />;
}
