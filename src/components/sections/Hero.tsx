// Seção "Hero": primeiro bloco visível ao abrir o site. Selo "Hoje: ...", nome, cargo,
// frase de impacto, resumo, botões de ação, foto e a faixa de números (profile.stats).
// Quase todo texto aqui vem de dict.profile (src/content/pt/profile.ts e content/en/profile.ts).
// Foto: troque o arquivo public/images/avatar.jpg (caminho definido em shared/profile-meta.ts).

import Image from "next/image";
import { ArrowDown, Download, MapPin } from "lucide-react";
import { GithubIcon } from "@/components/icons/GithubIcon";
import { LinkedinIcon } from "@/components/icons/LinkedinIcon";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/Reveal";
import { getDictionary, getUi, type Locale } from "@/lib/i18n";

export async function Hero({ locale }: { locale: Locale }) {
  const dict = await getDictionary(locale);
  const t = getUi(locale);
  const { profile, contact } = dict;

  return (
    <section id="about" className="relative scroll-mt-20 overflow-hidden">
      {/* Fundo: grade de pontos (Magic UI) + dois glows azul/violeta da identidade do site. */}
      <div className="bg-dots pointer-events-none absolute inset-0 -z-10" aria-hidden />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[40rem] bg-[radial-gradient(ellipse_60%_50%_at_30%_-10%,color-mix(in_oklch,var(--primary)_18%,transparent),transparent)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[40rem] bg-[radial-gradient(ellipse_45%_40%_at_85%_5%,color-mix(in_oklch,var(--accent-2)_14%,transparent),transparent)]"
        aria-hidden
      />

      <div className="mx-auto w-full max-w-5xl px-4 pt-12 pb-6 sm:px-6 md:pt-20 md:pb-8 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-[1.45fr_1fr]">
          <Reveal className="space-y-6" y={14}>
            {/* Selo de status: bolinha verde pulsando + "Hoje: ..." */}
            <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-border/70 bg-background/70 py-1 pr-3 pl-2 text-xs text-muted-foreground backdrop-blur">
              <span className="relative flex size-2 shrink-0">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:animate-none" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              <span className="truncate">{profile.currentStatus}</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-5xl font-bold tracking-tight md:text-7xl">{profile.name}</h1>
              <p className="text-xl font-medium text-foreground/90 md:text-2xl">{profile.role}</p>
              <p className="text-gradient-accent font-mono text-xs leading-relaxed font-medium md:text-sm">
                {profile.tagline}
              </p>
            </div>

            <p className="text-2xl leading-snug font-semibold tracking-tight text-balance md:text-[1.75rem]">
              {profile.headline}
            </p>

            <p className="max-w-xl text-base leading-relaxed text-muted-foreground">{profile.summary}</p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button size="lg" nativeButton={false} render={<a href="#contact" />}>
                {t.nav.contact}
              </Button>
              <Button size="lg" variant="outline" nativeButton={false} render={<a href={profile.cvUrl} download />}>
                <Download className="size-4" />
                {t.downloadCv}
              </Button>
              <div className="flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="LinkedIn"
                  nativeButton={false}
                  render={<a href={contact.linkedin} target="_blank" rel="noopener noreferrer" />}
                >
                  <LinkedinIcon className="size-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="GitHub"
                  nativeButton={false}
                  render={<a href={contact.github} target="_blank" rel="noopener noreferrer" />}
                >
                  <GithubIcon className="size-4" />
                </Button>
              </div>
            </div>
          </Reveal>

          {/* Foto em card arredondado, com glow atrás e um chip de localização sobreposto. */}
          <Reveal className="flex flex-col items-center gap-6 md:items-end" delay={0.15} y={14}>
            <div className="relative w-56 sm:w-64 md:w-full md:max-w-[19rem]">
              <div
                className="absolute -inset-10 -z-10 bg-[radial-gradient(closest-side_at_35%_35%,color-mix(in_oklch,var(--primary)_28%,transparent),transparent)]"
                aria-hidden
              />
              <div
                className="absolute -inset-10 -z-10 bg-[radial-gradient(closest-side_at_68%_65%,color-mix(in_oklch,var(--accent-2)_22%,transparent),transparent)]"
                aria-hidden
              />
              <div className="relative aspect-square w-full overflow-hidden rounded-[2rem] border border-border/60 bg-muted shadow-2xl">
                <Image
                  src={profile.avatarSrc}
                  alt={profile.name}
                  fill
                  sizes="(min-width: 768px) 19rem, 16rem"
                  className="object-cover"
                  priority
                  quality={95}
                />
              </div>
              <div className="absolute -bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-border/70 bg-background/90 px-3 py-1.5 text-xs whitespace-nowrap shadow-lg backdrop-blur">
                <MapPin className="size-3 text-primary" aria-hidden />
                {contact.location}
              </div>
            </div>
            <div className="mt-4 flex flex-wrap justify-center gap-1.5 md:justify-end">
              {profile.focusAreas.map((area) => (
                <Badge key={area} variant="secondary">
                  {area}
                </Badge>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Faixa de números de destaque (profile.stats). */}
        <Reveal delay={0.25} y={10}>
          <dl className="mt-14 grid grid-cols-2 overflow-hidden rounded-2xl border border-border/70 bg-background/60 backdrop-blur md:grid-cols-4">
            {profile.stats.map((stat, i) => (
              <div
                key={stat.label}
                className={[
                  "flex flex-col gap-1 p-5",
                  i % 2 === 1 ? "border-l border-border/70" : "",
                  i >= 2 ? "border-t border-border/70 md:border-t-0" : "",
                  i === 2 ? "md:border-l" : "",
                ].join(" ")}
              >
                <dt className="order-2 text-xs leading-snug text-muted-foreground">{stat.label}</dt>
                <dd className="order-1 text-3xl font-semibold tracking-tight text-gradient-accent">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <a
          href="#differentials"
          className="mx-auto mt-10 flex w-fit items-center gap-2 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowDown className="size-3.5 animate-bounce motion-reduce:animate-none" aria-hidden />
          {t.nav.differentials}
        </a>
      </div>
    </section>
  );
}
