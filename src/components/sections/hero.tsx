import Image from "next/image";
import Link from "next/link";

import { ArrowIcon, ButtonLink } from "@/components/ui/button-link";
import { container } from "@/components/ui/section-heading";
import { getPublishedProjects } from "@/lib/data/projects";
import { siteConfig } from "@/lib/site";

// Perché scegliermi, in tre parole chiave
const promises = ["Un unico referente", "Su misura, niente template", "Assistenza dopo il lancio"];

// Server Component: i dati dei progetti arrivano dalla cache, nessun JavaScript nel browser.
// L'<h1> è l'elemento LCP: non viene animato, così compare subito.
export async function Hero() {
  const projects = await getPublishedProjects();
  // Un progetto in evidenza con immagine fa da "copertina" della pagina.
  // Prendiamo l'ultimo: il primo apre già la sezione Progetti, così non si ripete subito
  const withCover = projects.filter((p) => p.cover !== null);
  const lead = withCover.filter((p) => p.featured).at(-1) ?? withCover[0] ?? null;

  return (
    <section aria-labelledby="hero-title">
      <div className={`${container} pt-16 pb-24 sm:pt-24 lg:pt-32 lg:pb-32`}>
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-muted">
          <p>
            <span className="text-foreground">{siteConfig.name}</span> — {siteConfig.role}
          </p>
          <p className="inline-flex items-center gap-2">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-emerald-500" />
            Disponibile per nuovi progetti
          </p>
        </div>

        <h1
          id="hero-title"
          className="mt-12 max-w-5xl text-[2.5rem] leading-[1.06] font-medium tracking-[-0.04em] text-balance sm:mt-16 sm:text-[3.6rem] lg:text-[4.5rem]"
        >
          Siti web, web app e gestionali su misura{" "}
          <span className="text-muted">per far crescere la tua attività.</span>
        </h1>

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-6">
            <p className="text-lg leading-relaxed text-pretty text-muted">
              Sono uno sviluppatore web full-stack. Aiuto privati, professionisti
              e aziende a trasformare un&apos;idea in un prodotto digitale veloce,
              affidabile e semplice da usare, seguendo ogni progetto
              dall&apos;analisi alla messa online.
            </p>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-foreground">
              {promises.map((item) => (
                <li key={item} className="inline-flex items-center gap-2">
                  <span aria-hidden="true" className="size-1 rounded-full bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-4 lg:col-span-5 lg:col-start-8 lg:justify-end">
            <ButtonLink href="/#contact" arrow>
              Parliamo del tuo progetto
            </ButtonLink>
            <ButtonLink href="/#projects" variant="link">
              Scopri i miei lavori
            </ButtonLink>
          </div>
        </div>

        {/* Un solo lavoro reale, grande: dice più di qualsiasi decorazione */}
        {lead?.cover && (
          <figure className="mt-20 lg:mt-28">
            <Link
              href="/#projects"
              className="group block overflow-hidden rounded-xl border border-border bg-surface"
            >
              <div className="relative aspect-[16/10] sm:aspect-[16/8]">
                <Image
                  src={lead.cover.src}
                  alt={lead.cover.alt}
                  fill
                  priority
                  sizes="(min-width: 1152px) 1088px, 94vw"
                  quality={90}
                  placeholder={lead.cover.blurDataURL ? "blur" : "empty"}
                  blurDataURL={lead.cover.blurDataURL ?? undefined}
                  className="object-cover object-top transition-transform duration-[1.2s] ease-out group-hover:scale-[1.015] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
              </div>
              <span className="sr-only">Vai ai progetti</span>
            </Link>
            <figcaption className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-sm">
              <span className="text-foreground">{lead.title}</span>
              <span className="text-muted">{lead.role ?? "Progetto in evidenza"}</span>
            </figcaption>
          </figure>
        )}

        {!lead && (
          <Link
            href="/#projects"
            className="group mt-20 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
          >
            Guarda i progetti <ArrowIcon />
          </Link>
        )}
      </div>
    </section>
  );
}
