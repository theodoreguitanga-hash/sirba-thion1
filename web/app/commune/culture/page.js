import PageCommune from "@/components/PageCommune";
import { culture } from "@/data/commune";

export default function Page() {
  return <PageCommune titre="Culture et traditions" contenu={culture} />;
}
