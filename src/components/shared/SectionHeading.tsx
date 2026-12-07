// Cabeçalho padrão de cada seção: numerozinho decorativo (eyebrow, ex: "01"), título grande
// e, opcionalmente, uma frase curta de apoio logo abaixo.

export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-10 md:mb-12">
      {eyebrow && (
        <p className="flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-primary uppercase">
          <span>{eyebrow}</span>
          <span className="h-px w-10 bg-primary/40" aria-hidden />
        </p>
      )}
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance md:text-4xl">{title}</h2>
      {description && (
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">{description}</p>
      )}
    </div>
  );
}
