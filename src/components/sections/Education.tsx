// Seção "Formação": lista de cursos à esquerda e card de idiomas à direita.
// Cursos vêm de dict.education (src/content/pt|en/education.ts), idiomas de dict.languages
// (src/content/pt|en/skills.ts). Títulos vêm de src/lib/i18n.ts.

import { GraduationCap, Languages } from "lucide-react";
import { SectionContainer } from "@/components/shared/SectionContainer";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { getDictionary, getUi, type Locale } from "@/lib/i18n";
import { formatPeriodDate } from "@/lib/utils";

const levelWidth: Record<string, string> = {
  Nativo: "100%",
  Native: "100%",
  Intermediário: "60%",
  Intermediate: "60%",
  Básico: "30%",
  Basic: "30%",
};

export async function Education({ locale }: { locale: Locale }) {
  const dict = await getDictionary(locale);
  const t = getUi(locale);

  return (
    <SectionContainer id="education">
      <SectionHeading eyebrow="05" title={t.educationTitle} description={t.educationDescription} />
      <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
        <ul className="divide-y divide-border/70 rounded-2xl border border-border/70 bg-card/60">
          {dict.education.map((item) => (
            <li key={item.id} className="flex items-start gap-4 p-5">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <GraduationCap className="size-4" aria-hidden />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <p className="font-medium">{item.degree}</p>
                  <span className="font-mono text-xs text-muted-foreground">
                    {item.startDate === item.endDate
                      ? formatPeriodDate(item.startDate, locale)
                      : `${formatPeriodDate(item.startDate, locale)} ${t.periodSeparator} ${
                          item.endDate === "present" ? t.present : formatPeriodDate(item.endDate, locale)
                        }`}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">{item.institution}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="self-start rounded-2xl border border-border/70 bg-card/60 p-5">
          <h3 className="mb-5 flex items-center gap-2 font-mono text-xs tracking-wider text-primary uppercase">
            <Languages className="size-4" aria-hidden />
            {t.languagesTitle}
          </h3>
          <ul className="space-y-4">
            {dict.languages.map((lang) => (
              <li key={lang.language}>
                <div className="mb-1.5 flex items-baseline justify-between text-sm">
                  <span className="font-medium">{lang.language}</span>
                  <span className="text-xs text-muted-foreground">{lang.level}</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-primary to-accent-2"
                    style={{ width: levelWidth[lang.level] ?? "50%" }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SectionContainer>
  );
}
