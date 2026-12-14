import { ArrowIcon, ButtonLink } from "@/components/ui/button-link";
import { container, contentColumn, SectionHeader } from "@/components/ui/section-heading";

// Servizi offerti: testo statico (Server Component, zero JavaScript nel browser).
const services = [
  {
    title: "Siti web professionali",
    text: "Siti vetrina e aziendali moderni e veloci, ottimizzati per Google, che presentano la tua attività e trasformano le visite in contatti.",
    includes: ["Design responsive", "SEO e prestazioni", "Contatti e prenotazioni online"],
  },
  {
    title: "Web application",
    text: "Applicazioni da usare nel browser, senza installare nulla: aree riservate, dashboard e strumenti per i tuoi clienti o il tuo team.",
    includes: ["Aree riservate", "Prenotazioni e calendari", "Dashboard su misura"],
  },
  {
    title: "Gestionali e software personalizzati",
    text: "Software costruito sui processi reali della tua attività: fatturazione, documenti, anagrafiche e scadenze in un'unica piattaforma.",
    includes: ["Ruoli e permessi", "Documenti e PDF automatici", "Report e statistiche"],
  },
  {
    title: "Database e backend",
    text: "Strutture dati solide e logica server affidabile con PHP, Laravel e MySQL, per applicazioni che crescono insieme a te.",
    includes: ["Progettazione del database", "API e integrazioni", "Pannelli di amministrazione"],
  },
  {
    title: "Manutenzione e assistenza",
    text: "Aggiornamenti, correzioni, ottimizzazione e restyling di siti e applicazioni esistenti, per mantenerli veloci, sicuri e attuali.",
    includes: ["Aggiornamenti e correzioni", "Ottimizzazione", "Restyling e nuove funzioni"],
  },
];

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="border-t border-border">
      <div className={`${container} py-24 lg:py-36`}>
        <SectionHeader
          index="02"
          label="Servizi"
          id="services-title"
          title="Cosa posso realizzare per te."
          intro="Dal sito vetrina all'applicazione aziendale: progetti web completi, per privati, professionisti e aziende."
        />

        <div className="mt-14 grid lg:mt-20 lg:grid-cols-12 lg:gap-8">
          <div className={contentColumn}>
            {/* Elenco a righe: la tipografia fa il lavoro, niente card */}
            <ol className="border-b border-border">
              {services.map((service, index) => (
                <li
                  key={service.title}
                  className="reveal group grid gap-3 border-t border-border py-8 sm:grid-cols-[3rem_1fr] sm:gap-6 md:grid-cols-[3rem_14rem_1fr] lg:py-10"
                >
                  <span className="font-mono text-xs text-muted transition-colors duration-300 group-hover:text-accent sm:pt-2">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-xl leading-snug font-medium tracking-tight text-balance text-foreground sm:text-2xl">
                    {service.title}
                  </h3>
                  <div className="sm:col-start-2 md:col-start-auto">
                    <p className="leading-relaxed text-pretty text-muted">{service.text}</p>
                    <p className="mt-4 text-sm text-foreground">
                      <span className="sr-only">Include: </span>
                      {service.includes.join(" · ")}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="reveal mt-12 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-muted">
                Non trovi quello che cerchi? <span className="text-foreground">Raccontami la tua idea.</span>
              </p>
              <ButtonLink href="/#contact" variant="link">
                Richiedi un preventivo <ArrowIcon />
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
