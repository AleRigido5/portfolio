import { Eyebrow, SectionTitle } from "@/components/ui/section-heading";
import { getWorkExperiences, type ExperienceItem } from "@/lib/data/experiences";

// Le colonne DATE di MySQL arrivano come mezzanotte UTC:
// formattiamo in UTC per non slittare al mese precedente
const monthYear = new Intl.DateTimeFormat("it-IT", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

function formatMonth(iso: string) {
  const label = monthYear.format(new Date(iso)).replace(".", "");
  return label.charAt(0).toUpperCase() + label.slice(1); // "Gen 2026"
}

export async function Experience() {
  const experiences = await getWorkExperiences();

  return (
    <section id="experience" aria-labelledby="experience-title" className="border-t border-border">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 py-28 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:py-40">
        {/* Intestazione: resta ferma durante lo scroll su desktop */}
        <div className="reveal lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
          <Eyebrow index="04">Esperienze</Eyebrow>
          <SectionTitle id="experience-title">Esperienza sul campo.</SectionTitle>
          <p className="mt-6 text-lg leading-relaxed text-pretty text-muted">
            Software utilizzato ogni giorno in azienda, dalle prenotazioni online
            alla gestione amministrativa: progettato e sviluppato dal database
            all&apos;interfaccia.
          </p>
        </div>

        {experiences.length === 0 ? (
          <p className="text-muted lg:col-span-8">Esperienze in aggiornamento.</p>
        ) : (
          <ol className="space-y-6 lg:col-span-8 lg:pl-8">
            {experiences.map((item) => (
              <ExperienceCard key={item.id} item={item} />
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}

function ExperienceCard({ item }: { item: ExperienceItem }) {
  const isCurrent = item.endDate === null;

  return (
    <li className="reveal">
      <article className="relative overflow-hidden rounded-[2rem] border border-border bg-surface">
        {/* Barra d'accento in alto: segna l'esperienza in corso */}
        {isCurrent && (
          <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-accent via-accent-2 to-transparent" />
        )}

        {/* Intestazione: periodo, ruolo, organizzazione */}
        <header className="flex flex-col gap-6 border-b border-border p-7 sm:flex-row sm:items-start sm:justify-between sm:p-10">
          <div>
            <h3 className="text-2xl font-medium tracking-tight text-foreground sm:text-3xl">{item.role}</h3>
            <p className="mt-2 text-muted">
              {item.url ? (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-sm text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-accent"
                >
                  {item.organization}
                  <span className="sr-only"> (si apre in una nuova scheda)</span>
                </a>
              ) : (
                item.organization
              )}
              {item.location && <> · {item.location}</>}
            </p>
          </div>

          <p className="flex shrink-0 flex-wrap items-center gap-3 text-sm text-muted sm:flex-col sm:items-end">
            <span className="font-mono">
              <time dateTime={item.startDate}>{formatMonth(item.startDate)}</time>
              {" — "}
              {item.endDate ? <time dateTime={item.endDate}>{formatMonth(item.endDate)}</time> : "Oggi"}
            </span>
            {isCurrent && (
              <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                <span aria-hidden="true" className="relative flex size-1.5">
                  <span className="absolute size-full rounded-full bg-accent opacity-70 motion-safe:animate-ping" />
                  <span className="relative size-1.5 rounded-full bg-accent" />
                </span>
                In corso
              </span>
            )}
          </p>
        </header>

        <div className="p-7 sm:p-10">
          {item.description && (
            <p className="max-w-3xl text-lg leading-relaxed text-pretty text-foreground/90">{item.description}</p>
          )}

          {item.highlights.length > 0 && (
            <>
              <h4 className="mt-10 text-sm font-medium text-muted">Cosa ho realizzato</h4>
              <ul className="mt-5 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
                {item.highlights.map((highlight, index) => (
                  <li key={highlight} className="flex gap-4 bg-surface p-5 text-sm leading-relaxed text-foreground">
                    <span className="font-mono text-xs text-accent">{String(index + 1).padStart(2, "0")}</span>
                    <span className="text-pretty">{highlight}</span>
                  </li>
                ))}
              </ul>
            </>
          )}

          {item.technologies.length > 0 && (
            <p className="mt-8 text-sm text-muted">
              <span className="text-foreground">Tecnologie:</span>{" "}
              {item.technologies.map((tech) => tech.name).join(" · ")}
            </p>
          )}
        </div>
      </article>
    </li>
  );
}
