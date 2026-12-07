// Seção "Skills": faixa rolante com todas as tecnologias (Magic UI "Marquee") e,
// abaixo, um card por categoria. Categorias vêm de dict.skills
// (src/content/pt/skills.ts e src/content/en/skills.ts). Idiomas ficam na seção Formação.

import { Badge } from "@/components/ui/badge";
import { Marquee } from "@/components/shared/Marquee";
import { SectionContainer } from "@/components/shared/SectionContainer";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { SpotlightCard } from "@/components/shared/SpotlightCard";
import { getDictionary, getUi, type Locale } from "@/lib/i18n";

export async function Skills({ locale }: { locale: Locale }) {
  const dict = await getDictionary(locale);
  const t = getUi(locale);

  // Primeiros itens de cada categoria pra faixa rolante, sem repetição.
  const highlights = [...new Set(dict.skills.flatMap((c) => c.items.slice(0, 4)))];

  return (
    <SectionContainer id="skills">
      <SectionHeading eyebrow="04" title="Skills" description={t.skillsDescription} />

      <div className="mb-8">
        <Marquee items={highlights} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {dict.skills.map((category) => (
          <SpotlightCard key={category.id} className="p-5">
            <h3 className="mb-3 font-mono text-xs tracking-wider text-primary uppercase">{category.label}</h3>
            <div className="flex flex-wrap gap-1.5">
              {category.items.map((item) => (
                <Badge key={item} variant="outline" className="h-6 px-2.5">
                  {item}
                </Badge>
              ))}
            </div>
          </SpotlightCard>
        ))}
      </div>
    </SectionContainer>
  );
}
