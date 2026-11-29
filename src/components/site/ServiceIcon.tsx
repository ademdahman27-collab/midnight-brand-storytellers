import { Palette, Code2, Scissors, Clapperboard, Users, Lightbulb } from "lucide-react";
import type { ServiceKey } from "@/lib/i18n";

const map = { graphic: Palette, web: Code2, video: Scissors, film: Clapperboard, community: Users, consulting: Lightbulb };
export function ServiceIcon({ k, className }: { k: ServiceKey; className?: string }) {
  const I = map[k];
  return <I className={className} />;
}
