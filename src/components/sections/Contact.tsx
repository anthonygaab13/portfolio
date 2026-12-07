// Seção "Contato": card grande de chamada com e-mail, WhatsApp e redes.
// Título/frase vêm de t.contactTitle / t.contactDescription (src/lib/i18n.ts). Links/telefone vêm
// de dict.contact (src/content/pt|en/contact.ts, que puxam de shared/profile-meta.ts).

import { Mail } from "lucide-react";
import { GithubIcon } from "@/components/icons/GithubIcon";
import { InstagramIcon } from "@/components/icons/InstagramIcon";
import { LinkedinIcon } from "@/components/icons/LinkedinIcon";
import { WhatsappIcon } from "@/components/icons/WhatsappIcon";
import { Button } from "@/components/ui/button";
import { SectionContainer } from "@/components/shared/SectionContainer";
import { getDictionary, getUi, type Locale } from "@/lib/i18n";

export async function Contact({ locale }: { locale: Locale }) {
  const dict = await getDictionary(locale);
  const t = getUi(locale);
  const { contact } = dict;

  return (
    <SectionContainer id="contact">
      <div className="border-gradient relative overflow-hidden rounded-3xl px-6 py-12 text-center md:px-12 md:py-16">
        <div className="bg-dots pointer-events-none absolute inset-0 -z-0 opacity-70" aria-hidden />
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_0%,color-mix(in_oklch,var(--primary)_14%,transparent),transparent)]"
          aria-hidden
        />
        <div className="relative">
          <p className="font-mono text-xs tracking-[0.2em] text-primary uppercase">06 · {t.nav.contact}</p>
          <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-semibold tracking-tight text-balance md:text-4xl">
            {t.contactTitle}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
            {t.contactDescription}
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
            <Button size="lg" nativeButton={false} render={<a href={`mailto:${contact.email}`} />}>
              <Mail className="size-4" />
              {contact.email}
            </Button>
            {contact.phone && (
              // wa.me exige só dígitos (sem "+", espaço ou traço).
              <Button
                size="lg"
                variant="outline"
                nativeButton={false}
                render={
                  <a href={`https://wa.me/${contact.phone.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer" />
                }
              >
                <WhatsappIcon className="size-4" />
                WhatsApp
              </Button>
            )}
          </div>

          <div className="mt-6 flex items-center justify-center gap-2">
            {[
              { href: contact.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
              { href: contact.github, label: "GitHub", Icon: GithubIcon },
              { href: contact.instagram, label: "Instagram", Icon: InstagramIcon },
            ].map(({ href, label, Icon }) => (
              <Button
                key={label}
                variant="ghost"
                size="icon"
                aria-label={label}
                nativeButton={false}
                render={<a href={href} target="_blank" rel="noopener noreferrer" />}
              >
                <Icon className="size-4" />
              </Button>
            ))}
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
