// Seção "Experiência". Organização:
//  - o cargo atual aparece num card em destaque, com resumo, contribuições e stack;
//  - as demais empresas seguem numa timeline; cargos seguidos na mesma empresa (MRV&CO)
//    ficam agrupados sob um único nome de empresa;
//  - os bullets das posições anteriores ficam recolhidos num "Ver mais" (<details> nativo,
//    funciona sem JavaScript) pra página não virar um paredão de texto.
// Texto vem de dict.experience (src/content/pt/experience.ts e src/content/en/experience.ts).

import { ChevronDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { SectionContainer } from "@/components/shared/SectionContainer";
import { SectionHeading } from "@/components/shared/SectionHeading";
import type { ExperienceItem } from "@/content/types";
import { getDictionary, getUi, type Locale } from "@/lib/i18n";
import { formatPeriodDate } from "@/lib/utils";

type Ui = ReturnType<typeof getUi>;

function period(item: ExperienceItem, locale: Locale, t: Ui) {
  const end = item.endDate === "present" ? t.present : formatPeriodDate(item.endDate, locale);
  return `${formatPeriodDate(item.startDate, locale)} ${t.periodSeparator} ${end}`;
}

function StackBadges({ stack }: { stack?: string[] }) {
  if (!stack || stack.length === 0) return null;
  return (
    <div className="flex flex-wrap gap-1.5">
      {stack.map((tech) => (
        <Badge key={tech} variant="outline" className="font-mono text-xs">
          {tech}
        </Badge>
      ))}
    </div>
  );
}

function Bullets({ bullets }: { bullets: string[] }) {
  return (
    <ul className="space-y-2 text-sm leading-relaxed text-muted-foreground">
      {bullets.map((bullet, i) => (
        <li key={i} className="flex gap-3">
          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary/70" aria-hidden />
          <span>{bullet}</span>
        </li>
      ))}
    </ul>
  );
}

export async function Experience({ locale }: { locale: Locale }) {
  const dict = await getDictionary(locale);
  const t = getUi(locale);

  const [current, ...past] = dict.experience;

  // Agrupa cargos consecutivos da mesma empresa.
  const groups: { company: string; roles: ExperienceItem[] }[] = [];
  for (const item of past) {
    const last = groups.at(-1);
    if (last && last.company === item.company) last.roles.push(item);
    else groups.push({ company: item.company, roles: [item] });
  }

  return (
    <SectionContainer id="experience">
      <SectionHeading eyebrow="02" title={t.nav.experience} description={t.experienceDescription} />

      {/* Cargo atual em destaque */}
      <article className="border-gradient rounded-2xl p-6 shadow-sm md:p-8">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-2xl font-semibold tracking-tight">{current.company}</h3>
              {current.endDate === "present" && (
                <Badge className="bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">{t.present}</Badge>
              )}
            </div>
            <p className="mt-1 text-base text-foreground/85">{current.role}</p>
          </div>
          <span className="font-mono text-xs text-muted-foreground">{period(current, locale, t)}</span>
        </div>
        {current.summary && (
          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-foreground/80 md:text-base">{current.summary}</p>
        )}
        <p className="mt-6 mb-3 font-mono text-xs tracking-wider text-primary uppercase">{t.contributions}</p>
        <Bullets bullets={current.bullets} />
        <div className="mt-6">
          <StackBadges stack={current.stack} />
        </div>
      </article>

      {/* Timeline das posições anteriores */}
      <ol className="relative mt-12 space-y-10 border-l border-border pl-8">
        {groups.map((group) => (
          <li key={group.roles[0].id} className="relative">
            <span
              className="absolute top-1.5 -left-[2.35rem] size-3 rounded-full border-2 border-primary bg-background"
              aria-hidden
            />
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h3 className="text-lg font-semibold tracking-tight">{group.company}</h3>
              {group.roles.length > 1 && (
                <span className="font-mono text-xs text-muted-foreground">
                  {group.roles.length} {t.rolesAt} ·{" "}
                  {formatPeriodDate(group.roles.at(-1)!.startDate, locale)} {t.periodSeparator}{" "}
                  {formatPeriodDate(group.roles[0].endDate, locale)}
                </span>
              )}
            </div>

            <div className={group.roles.length > 1 ? "mt-3 space-y-5 border-l border-dashed border-border/80 pl-5" : "mt-1"}>
              {group.roles.map((role) => (
                <div key={role.id} className="space-y-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                    <p className="text-sm font-medium text-foreground/90">{role.role}</p>
                    <span className="font-mono text-xs text-muted-foreground">{period(role, locale, t)}</span>
                  </div>
                  {role.summary && <p className="text-sm leading-relaxed text-muted-foreground">{role.summary}</p>}
                  {role.bullets.length > 0 && (
                    <details className="group">
                      <summary className="inline-flex cursor-pointer list-none items-center gap-1 text-xs font-medium text-primary hover:underline [&::-webkit-details-marker]:hidden">
                        <span className="group-open:hidden">{t.showMore}</span>
                        <span className="hidden group-open:inline">{t.showLess}</span>
                        <ChevronDown className="size-3.5 transition-transform group-open:rotate-180" aria-hidden />
                      </summary>
                      <div className="mt-3">
                        <Bullets bullets={role.bullets} />
                      </div>
                    </details>
                  )}
                  <StackBadges stack={role.stack} />
                </div>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </SectionContainer>
  );
}
