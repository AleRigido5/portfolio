import { container, SectionHeader } from "@/components/ui/section-heading";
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
      <div className={`${container} py-24 lg:py-36`}>
        <SectionHeader
          index="04"
          label="Esperienze"
          id="experience-title"
          title="Esperienza sul campo."
          intro="Software utilizzato ogni giorno in azienda, dalle prenotazioni online alla gestione amministrativa, progettato e sviluppato dal database all'interfaccia."
        />

        {experiences.length === 0 ? (
          <p className="mt-14 text-muted lg:mt-20">Esperienze in aggiornamento.</p>
        ) : (
          <ol className="mt-14 lg:mt-20">
            {experiences.map((item) => (
              <ExperienceRow key={item.id} item={item} />
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}

function ExperienceRow({ item }: { item: ExperienceItem }) {
  const isCurrent = item.endDate === null;

  return (
    <li className="reveal grid gap-6 border-t border-border pt-8 lg:grid-cols-12 lg:gap-8">
      {/* Periodo */}
      <p className="text-sm text-muted lg:col-span-3">
        <time dateTime={item.startDate}>{formatMonth(item.startDate)}</time>
        {" — "}
        {item.endDate ? <time dateTime={item.endDate}>{formatMonth(item.endDate)}</time> : "Oggi"}
        {isCurrent && (
          <span className="mt-2 flex items-center gap-2 text-foreground">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
            In corso
          </span>
        )}
      </p>

      <article className="lg:col-span-9">
        <h3 className="text-2xl font-medium tracking-tight text-foreground sm:text-3xl">{item.role}</h3>
        <p className="mt-2 text-muted">
          {item.url ? (
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm text-foreground underline decoration-border underline-offset-[6px] transition-[text-decoration-color] hover:decoration-accent"
            >
              {item.organization}
              <span className="sr-only"> (si apre in una nuova scheda)</span>
            </a>
          ) : (
            item.organization
          )}
          {item.location && <> · {item.location}</>}
        </p>

        {item.description && (
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-pretty text-muted">{item.description}</p>
        )}

        {item.highlights.length > 0 && (
          <>
            <h4 className="mt-12 text-sm text-muted">Cosa ho realizzato</h4>
            <ul className="mt-4 grid border-t border-border sm:grid-cols-2 sm:gap-x-8">
              {item.highlights.map((highlight) => (
                <li key={highlight} className="border-b border-border py-3.5 text-pretty text-foreground">
                  {highlight}
                </li>
              ))}
            </ul>
          </>
        )}

        {item.technologies.length > 0 && (
          <p className="mt-8 text-sm text-muted">
            <span className="sr-only">Tecnologie: </span>
            {item.technologies.map((tech) => tech.name).join(", ")}
          </p>
        )}
      </article>
    </li>
  );
}
