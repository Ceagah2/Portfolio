import { DigitalCard } from "@/components/shared/digital-card";
import { cardMetadata } from "@/lib/card";

export const metadata = cardMetadata("pt-br");

export default function Card() {
  return <DigitalCard locale="pt-br" />;
}
