// Seção "O que faço": grid em bento (padrão Magic UI "Bento Grid") com as 5 frentes de atuação.
// Os cards vêm de dict.differentials (src/content/pt/differentials.ts e content/en/differentials.ts).
// Os dois primeiros cards ficam largos (3 de 6 colunas) e os outros três ocupam 2 colunas cada.

import { Bot, ChartColumn, Handshake, ShieldCheck, Workflow } from "lucide-react";
import { SectionContainer } from "@/components/shared/SectionContainer";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { SpotlightCard } from "@/components/shared/SpotlightCard";
import type { DifferentialItem } from "@/content/types";
import { getDictionary, getUi, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const icons: Record<DifferentialItem["icon"], typeof Bot> = {
  pipeline: Workflow,
  chart: ChartColumn,
  shield: ShieldCheck,
  bot: Bot,
  bridge: Handshake,
};

export async function Differentials({ locale }: { locale: Locale }) {
  const dict = await getDictionary(locale);
  const t = getUi(locale);

  return (
    <SectionContainer id="differentials">
      <SectionHeading eyebrow="01" title={t.nav.differentials} description={t.differentialsDescription} />
      <div className="grid gap-4 md:grid-cols-6">
        {dict.differentials.map((item, i) => {
          const Icon = icons[item.icon];
          return (
            <SpotlightCard key={item.id} className={cn("flex flex-col gap-4", i < 2 ? "md:col-span-3" : "md:col-span-2")}>
              <div className="flex items-center justify-between">
                <span className="flex size-10 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
                  <Icon className="size-5" aria-hidden />
                </span>
                <span className="font-mono text-xs text-muted-foreground/70">0{i + 1}</span>
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-semibold tracking-tight">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
              </div>
            </SpotlightCard>
          );
        })}
      </div>
    </SectionContainer>
  );
}
