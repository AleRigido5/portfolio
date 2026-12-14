/**
 * Cornice "finestra del browser" per screenshot e anteprime dei progetti.
 * Il contenuto (di solito un next/image con fill) va nei children.
 */
export function BrowserFrame({
  label,
  className = "",
  children,
}: {
  /** Testo nella barra dell'indirizzo, es. "metheresort.it" */
  label?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`overflow-hidden rounded-[1.1rem] border border-border bg-surface shadow-2xl shadow-black/20 dark:shadow-black/60 ${className}`}
    >
      <div className="flex h-9 items-center gap-3 border-b border-border bg-surface px-3.5" aria-hidden="true">
        <span className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-foreground/15" />
          <span className="size-2.5 rounded-full bg-foreground/15" />
          <span className="size-2.5 rounded-full bg-foreground/15" />
        </span>
        {label && (
          <span className="mx-auto max-w-[60%] truncate rounded-md bg-background px-3 py-0.5 font-mono text-[0.68rem] text-muted">
            {label}
          </span>
        )}
        {label && <span className="w-[42px]" />}
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}
