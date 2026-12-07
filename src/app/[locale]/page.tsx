// Monta a página principal do site, juntando cada seção na ordem em que aparecem na tela.
// Pra reordenar seções (ex: colocar Projetos antes de Skills), basta mudar a ordem aqui
// (e ajustar o "eyebrow" numerado dentro de cada seção, se quiser manter a sequência 01, 02...).
// Não tem texto pra editar neste arquivo — os textos ficam em src/content/pt e src/content/en.

import { Reveal } from "@/components/shared/Reveal";
import { Hero } from "@/components/sections/Hero";
import { Differentials } from "@/components/sections/Differentials";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Education } from "@/components/sections/Education";
import { Contact } from "@/components/sections/Contact";
import { isLocale, type Locale } from "@/lib/i18n";
import { notFound } from "next/navigation";

export default async function LocalePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;

  return (
    <>
      <Hero locale={locale} />
      <Reveal>
        <Differentials locale={locale} />
      </Reveal>
      <Reveal>
        <Experience locale={locale} />
      </Reveal>
      <Reveal>
        <Projects locale={locale} />
      </Reveal>
      <Reveal>
        <Skills locale={locale} />
      </Reveal>
      <Reveal>
        <Education locale={locale} />
      </Reveal>
      <Reveal>
        <Contact locale={locale} />
      </Reveal>
    </>
  );
}
