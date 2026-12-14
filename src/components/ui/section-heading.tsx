/**
 * Intestazione di sezione: etichetta con trattino, titolo grande e testo introduttivo.
 * Il titolo ha l'id usato da aria-labelledby della <section>.
 */
export function Eyebrow({ index, children }: { index?: string; children: React.ReactNode }) {
  return (
    <p className="inline-flex items-center gap-3 text-sm font-medium text-muted">
      {index && <span className="font-mono text-xs text-accent">{index}</span>}
      <span aria-hidden="true" className="h-px w-8 bg-gradient-to-r from-accent to-accent-2" />
      <span className="text-foreground">{children}</span>
    </p>
  );
}

export function SectionTitle({
  id,
  children,
  className = "",
}: {
  id: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h2
      id={id}
      className={`mt-6 text-[2.1rem] leading-[1.08] font-medium tracking-[-0.03em] text-balance text-foreground sm:text-[2.6rem] lg:text-[3.1rem] ${className}`}
    >
      {children}
    </h2>
  );
}
