import { Poradnik, metadanePoradnikaListy } from "@/widoki/Poradnik";

export const metadata = metadanePoradnikaListy();

export default function StronaPoradnika() {
  return <Poradnik />;
}
