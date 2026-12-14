import Image from "next/image";

import { Eyebrow, SectionTitle } from "@/components/ui/section-heading";
import { getSkillGroups } from "@/lib/data/technologies";
import { siteConfig } from "@/lib/site";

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
    <section id="about" aria-labelledby="about-title" className="scroll-mt-20">
      <div className="mx-auto grid max-w-7xl gap-16 px-5 py-28 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:py-40">
        {/* Colonna sinistra: biglietto da visita + strumenti (sticky su desktop) */}
        <div className="reveal order-2 lg:sticky lg:top-28 lg:order-1 lg:col-span-5 lg:self-start">
          <div className="relative overflow-hidden rounded-[2rem] border border-border bg-surface p-7 sm:p-9">
            <div
              aria-hidden="true"
              className="absolute -top-24 -right-24 size-72 bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--accent)_22%,transparent),transparent)]"
            />
            <div className="relative flex items-center gap-5">
              <span className="flex size-20 shrink-0 items-center justify-center rounded-2xl border border-border bg-background">
                <Image src="/brand/icona-chiara-512.png" alt="" width={64} height={64} unoptimized className="size-14 object-contain dark:hidden" />
                <Image src="/brand/icona-scura-512.png" alt="" width={64} height={64} unoptimized className="hidden size-14 object-contain dark:block" />
              </span>
              <div>
                <p className="text-xl font-medium tracking-tight text-foreground">{siteConfig.name}</p>
                <p className="mt-0.5 text-sm text-muted">{siteConfig.role}</p>
              </div>
            </div>

            <dl className="relative mt-8 grid grid-cols-2 gap-4 border-t border-border pt-6 text-sm">
              <div>
                <dt className="text-xs text-muted">Base</dt>
                <dd className="mt-1 font-medium text-foreground">Italia · da remoto</dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Stato</dt>
                <dd className="mt-1 inline-flex items-center gap-2 font-medium text-foreground">
                  <span aria-hidden="true" className="size-2 rounded-full bg-emerald-500" />
                  Disponibile
                </dd>
              </div>
            </dl>
          </div>

          {skillGroups.length > 0 && (
            <div className="mt-10">
              <h3 className="text-sm font-medium text-foreground">Strumenti con cui lavoro</h3>
              <dl className="mt-4 divide-y divide-border border-y border-border">
                {skillGroups.map((group) => (
                  <div key={group.category} className="grid grid-cols-[7.5rem_1fr] gap-4 py-3.5 text-sm">
                    <dt className="text-muted">{group.label}</dt>
                    <dd className="text-foreground">{group.items.map((tech) => tech.name).join(", ")}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>

        {/* Colonna destra: presentazione e metodo */}
        <div className="order-1 lg:order-2 lg:col-span-7 lg:pl-8">
          <div className="reveal">
            <Eyebrow index="01">Chi sono</Eyebrow>
            <SectionTitle id="about-title">
              Un solo referente, <span className="text-muted">dal database all&apos;interfaccia.</span>
            </SectionTitle>

            <div className="mt-8 max-w-2xl space-y-5 text-lg leading-relaxed text-pretty text-muted">
              <p>
                Sono Alessandro, sviluppatore web full-stack. Lavoro principalmente
                con <strong className="font-medium text-foreground">PHP, Laravel e MySQL</strong> per
                la parte server e con <strong className="font-medium text-foreground">React e Next.js</strong> per
                le interfacce.
              </p>
              <p>
                Realizzo siti web, web app e gestionali su misura per aziende,
                professionisti e attività locali: dal sito vetrina all&apos;area
                riservata, dalle prenotazioni online ai pannelli di amministrazione.
                Curo ogni progetto con attenzione alla chiarezza del codice, alle
                prestazioni e alla semplicità d&apos;uso.
              </p>
            </div>
          </div>

          <h3 className="reveal mt-20 text-sm font-medium text-foreground">Come lavoro</h3>
          <ol className="mt-6 grid gap-x-10 sm:grid-cols-2">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="reveal group border-t border-border py-7"
                style={{ "--i": index % 2 } as React.CSSProperties}
              >
                <span className="font-mono text-sm text-muted transition-colors duration-300 group-hover:text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="mt-3 text-lg font-medium tracking-tight text-foreground">{step.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-pretty text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
