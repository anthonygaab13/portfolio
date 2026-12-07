// Faixa horizontal que rola sozinha em loop (padrão "Marquee" da Magic UI).
// A lista é renderizada duas vezes pra animação de -50% emendar sem salto.
// Para quem usa "reduzir movimento" no sistema, a faixa fica parada (ver globals.css).

export function Marquee({ items }: { items: string[] }) {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center gap-3 pr-3" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li
          key={item}
          className="rounded-full border border-border/70 bg-muted/40 px-4 py-1.5 font-mono text-xs whitespace-nowrap text-muted-foreground"
        >
          {item}
        </li>
      ))}
    </ul>
  );

  return (
    <div className="marquee-mask overflow-hidden">
      <div className="animate-marquee flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
