/**
 * Intestazione di sezione: etichetta con trattino, titolo grande e testo introduttivo.
 * Il titolo ha l'id usato da aria-labelledby della <section>.
 */
export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="inline-flex items-center gap-3 text-sm font-medium text-accent">
      <span aria-hidden="true" className="h-px w-8 bg-gradient-to-r from-accent to-accent-2" />
      {children}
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
      className={`mt-5 text-[2.35rem] leading-[1.05] font-semibold tracking-[-0.035em] text-balance text-foreground sm:text-5xl lg:text-[3.6rem] ${className}`}
    >
      {children}
    </h2>
  );
}
