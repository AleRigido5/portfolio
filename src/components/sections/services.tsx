import Link from "next/link";

import { ArrowIcon, ButtonLink } from "@/components/ui/button-link";
import { Eyebrow, SectionTitle } from "@/components/ui/section-heading";

// Servizi offerti: testo statico (Server Component, zero JavaScript nel browser).
// "span" decide la composizione della griglia asimmetrica da lg in su (6 colonne).
const services = [
  {
    title: "Siti web professionali",
    text: "Siti vetrina e aziendali moderni e veloci, ottimizzati per Google, che presentano la tua attività e trasformano le visite in contatti.",
    includes: ["Design responsive su ogni dispositivo", "SEO e prestazioni curate", "Contatti e prenotazioni online"],
    span: "lg:col-span-4",
    featured: true,
    icon: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M3 9h18M7 6.5h.01M10 6.5h.01" />
      </>
    ),
  },
  {
    title: "Web application",
    text: "Applicazioni da usare nel browser, senza installare nulla: aree riservate, dashboard e strumenti per i tuoi clienti o il tuo team.",
    includes: ["Aree riservate con accesso", "Prenotazioni e calendari", "Dashboard su misura"],
    span: "lg:col-span-2",
    icon: <path d="M8 9l-3 3 3 3M16 9l3 3-3 3M13.5 7l-3 10" />,
  },
  {
    title: "Gestionali e software personalizzati",
    text: "Software costruito sui processi reali della tua attività: fatturazione, documenti, anagrafiche e scadenze in un'unica piattaforma.",
    includes: ["Ruoli e permessi per utente", "Documenti e PDF automatici", "Report e statistiche"],
    span: "lg:col-span-2",
    icon: (
      <>
        <rect x="4" y="3" width="16" height="18" rx="2" />
        <path d="M8 8h8M8 12h8M8 16h5" />
      </>
    ),
  },
  {
    title: "Database e backend",
    text: "Strutture dati solide e logica server affidabile con PHP, Laravel e MySQL, per applicazioni che crescono insieme a te.",
    includes: ["Progettazione del database", "API e integrazioni", "Pannelli di amministrazione"],
    span: "lg:col-span-2",
    icon: (
      <>
        <ellipse cx="12" cy="6" rx="7" ry="3" />
        <path d="M5 6v6c0 1.66 3.13 3 7 3s7-1.34 7-3V6M5 12v6c0 1.66 3.13 3 7 3s7-1.34 7-3v-6" />
      </>
    ),
  },
  {
    title: "Manutenzione e assistenza",
    text: "Aggiornamenti, correzioni, ottimizzazione e restyling di siti e applicazioni esistenti, per mantenerli veloci, sicuri e attuali.",
    includes: ["Aggiornamenti e correzioni", "Ottimizzazione delle prestazioni", "Restyling e nuove funzioni"],
    span: "lg:col-span-2",
    icon: <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4 2.6-2.6Z" />,
  },
];

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="px-2 sm:px-4">
      {/* Fascia antracite a tutta larghezza, con angoli arrotondati: stacca la sezione dal resto */}
      <div className="relative isolate overflow-hidden rounded-[2rem] border border-border bg-surface-2 sm:rounded-[2.75rem]">
        <div
          aria-hidden="true"
          className="absolute -bottom-64 left-1/2 -z-10 h-[34rem] w-[60rem] -translate-x-1/2 bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--accent)_14%,transparent),transparent)]"
        />

        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
          <div className="reveal grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Eyebrow index="02">Servizi</Eyebrow>
              <SectionTitle id="services-title">
                Soluzioni digitali su misura per far crescere la tua attività.
              </SectionTitle>
            </div>
            <div className="lg:col-span-5 lg:pb-2">
              <p className="text-lg leading-relaxed text-pretty text-muted">
                Dal sito vetrina all&apos;applicazione aziendale: progetti web completi,
                pensati per privati, professionisti e aziende.
              </p>
              <ButtonLink href="/#contact" variant="ghost" arrow className="mt-5">
                Richiedi un preventivo
              </ButtonLink>
            </div>
          </div>

          <ul className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {services.map((service, index) => (
              <li
                key={service.title}
                style={{ "--i": index % 3 } as React.CSSProperties}
                className={`reveal ${service.span} ${service.featured ? "sm:col-span-2" : ""}`}
              >
                <article
                  className={`spotlight group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-background p-7 transition-[border-color,transform] duration-500 ease-out hover:-translate-y-1 hover:border-accent/40 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-8 ${
                    service.featured ? "lg:flex-row lg:gap-10" : ""
                  }`}
                >
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex size-12 items-center justify-center rounded-2xl border border-border bg-surface text-accent transition-[background-color,color,border-color] duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-foreground">
                        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="size-5">
                          {service.icon}
                        </svg>
                      </span>
                      <span className="font-mono text-xs text-muted">0{index + 1}</span>
                    </div>

                    <h3 className="mt-8 text-xl font-medium tracking-tight text-balance text-foreground sm:text-2xl">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-pretty text-muted sm:text-[0.95rem]">
                      {service.text}
                    </p>

                    <ul aria-label="Cosa include" className="mt-auto space-y-2 pt-7 text-sm text-foreground">
                      {service.includes.map((item) => (
                        <li key={item} className="flex items-center gap-2.5">
                          <span aria-hidden="true" className="h-px w-3 bg-accent" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {service.featured && <SiteSketch />}
                </article>
              </li>
            ))}

            {/* Chiusura della griglia: invito all'azione */}
            <li className="reveal sm:col-span-2 lg:col-span-6" style={{ "--i": 1 } as React.CSSProperties}>
              <Link
                href="/#contact"
                className="group flex flex-col items-start justify-between gap-4 rounded-3xl border border-dashed border-border px-7 py-6 transition-colors duration-300 hover:border-accent/50 hover:bg-background/60 sm:flex-row sm:items-center sm:px-8"
              >
                <span className="text-base text-muted">
                  Non trovi quello che cerchi? <span className="text-foreground">Raccontami la tua idea: troviamo insieme la soluzione.</span>
                </span>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-accent">
                  Scrivimi <ArrowIcon />
                </span>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

// Schizzo di un sito (solo CSS): dà corpo visivo al servizio principale
function SiteSketch() {
  return (
    <div
      aria-hidden="true"
      className="mt-8 w-full shrink-0 overflow-hidden rounded-2xl border border-border bg-surface lg:mt-0 lg:w-[46%]"
    >
      <div className="flex h-7 items-center gap-1.5 border-b border-border px-3">
        <span className="size-2 rounded-full bg-foreground/15" />
        <span className="size-2 rounded-full bg-foreground/15" />
        <span className="size-2 rounded-full bg-foreground/15" />
      </div>
      <div className="space-y-4 p-5">
        <div className="flex items-center justify-between">
          <div className="h-2 w-14 rounded-full bg-foreground/20" />
          <div className="flex gap-2">
            <div className="h-1.5 w-8 rounded-full bg-foreground/10" />
            <div className="h-1.5 w-8 rounded-full bg-foreground/10" />
            <div className="h-1.5 w-8 rounded-full bg-foreground/10" />
          </div>
        </div>
        <div className="space-y-2 pt-3">
          <div className="h-3 w-4/5 rounded-full bg-foreground/25" />
          <div className="h-3 w-3/5 rounded-full bg-foreground/25" />
          <div className="h-1.5 w-2/3 rounded-full bg-foreground/10" />
        </div>
        <div className="h-6 w-24 rounded-full bg-accent transition-[width] duration-500 ease-out group-hover:w-32 motion-reduce:transition-none" />
        <div className="grid grid-cols-3 gap-2 pt-2">
          <div className="aspect-[4/3] rounded-lg bg-gradient-to-br from-accent/30 to-accent-2/10" />
          <div className="aspect-[4/3] rounded-lg bg-foreground/[0.06]" />
          <div className="aspect-[4/3] rounded-lg bg-foreground/[0.06]" />
        </div>
      </div>
    </div>
  );
}
