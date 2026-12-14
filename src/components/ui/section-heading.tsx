/**
 * Intestazione "editoriale" delle sezioni: da lg in su l'etichetta (numero + nome)
 * sta nella colonna sinistra e titolo/introduzione nelle 9 colonne a destra.
 * Il titolo ha l'id usato da aria-labelledby della <section>.
 */
export function SectionHeader({
  index,
  label,
  id,
  title,
  intro,
}: {
  index: string;
  label: string;
  id: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
}) {
  return (
    <div className="reveal grid gap-6 lg:grid-cols-12 lg:gap-8">
      <p className="flex items-baseline gap-3 text-sm text-muted lg:col-span-3 lg:pt-3">
        <span className="font-mono text-xs text-accent">{index}</span>
        {label}
      </p>
      <div className="lg:col-span-9">
        <h2
          id={id}
          className="max-w-3xl text-[2.1rem] leading-[1.1] font-medium tracking-[-0.03em] text-balance text-foreground sm:text-[2.75rem] lg:text-[3.25rem]"
        >
          {title}
        </h2>
        {intro && (
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-muted">{intro}</p>
        )}
      </div>
    </div>
  );
}

/** Contenitore comune: stessa larghezza e margini in tutte le sezioni */
export const container = "mx-auto w-full max-w-6xl px-6 sm:px-10";

/** Colonna del contenuto, allineata al titolo dell'intestazione */
export const contentColumn = "lg:col-span-9 lg:col-start-4";
