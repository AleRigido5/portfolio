import { container, contentColumn, SectionHeader } from "@/components/ui/section-heading";
import { getSkillGroups } from "@/lib/data/technologies";

// Come lavoro: il percorso di un progetto, in quattro passi
const steps = [
  {
    title: "Ascolto e analisi",
    text: "Parto dalle esigenze della tua attività e dalla struttura dei dati, per costruire su basi solide.",
  },
  {
    title: "Progetto e sviluppo",
    text: "Codice chiaro e componenti riutilizzabili: il progetto resta facile da modificare ed estendere nel tempo.",
  },
  {
    title: "Prestazioni e accessibilità",
    text: "Pagine leggere, immagini ottimizzate e interfacce usabili da chiunque, verificate con Lighthouse.",
  },
  {
    title: "Messa online e assistenza",
    text: "Pubblicazione, aggiornamenti e manutenzione, con un rapporto diretto e senza intermediari.",
  },
];

// Server Component asincrono: legge le competenze dal database (in cache)
export async function About() {
  const skillGroups = await getSkillGroups();

  return (
    <section id="about" aria-labelledby="about-title" className="border-t border-border">
      <div className={`${container} py-24 lg:py-36`}>
        <SectionHeader
          index="01"
          label="Chi sono"
          id="about-title"
          title={
            <>
              Un solo referente, <span className="text-muted">dal database all&apos;interfaccia.</span>
            </>
          }
        />

        <div className="mt-14 grid lg:mt-20 lg:grid-cols-12 lg:gap-8">
          <div className={contentColumn}>
            <div className="reveal grid gap-6 text-lg leading-relaxed text-pretty text-muted md:grid-cols-2 md:gap-10">
              <p>
                Sono Alessandro, sviluppatore web full-stack. Lavoro principalmente
                con <span className="text-foreground">PHP, Laravel e MySQL</span> per
                la parte server e con <span className="text-foreground">React e Next.js</span> per
                le interfacce.
              </p>
              <p>
                Realizzo siti web, web app e gestionali su misura per aziende,
                professionisti e attività locali, con attenzione alla chiarezza
                del codice, alle prestazioni e alla semplicità d&apos;uso.
              </p>
            </div>

            {/* Metodo: elenco con linee sottili, niente card */}
            <h3 className="reveal mt-20 text-sm text-muted">Come lavoro</h3>
            <ol className="mt-6 border-b border-border">
              {steps.map((step, index) => (
                <li
                  key={step.title}
                  className="reveal grid gap-2 border-t border-border py-6 sm:grid-cols-[3rem_14rem_1fr] sm:gap-6"
                >
                  <span className="font-mono text-xs text-muted sm:pt-1.5">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="text-lg font-medium tracking-tight text-foreground">{step.title}</p>
                  <p className="leading-relaxed text-pretty text-muted">{step.text}</p>
                </li>
              ))}
            </ol>

            {skillGroups.length > 0 && (
              <>
                <h3 className="reveal mt-20 text-sm text-muted">Strumenti</h3>
                <dl className="mt-6 border-b border-border">
                  {skillGroups.map((group) => (
                    <div
                      key={group.category}
                      className="reveal grid gap-1 border-t border-border py-4 sm:grid-cols-[18.5rem_1fr] sm:gap-6"
                    >
                      <dt className="text-sm text-muted sm:pl-[4.5rem]">{group.label}</dt>
                      <dd className="text-foreground">{group.items.map((tech) => tech.name).join(", ")}</dd>
                    </div>
                  ))}
                </dl>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
