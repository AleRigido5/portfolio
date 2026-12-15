import Image from "next/image";

import { ButtonLink } from "@/components/ui/button-link";
import { BrowserFrame } from "@/components/ui/browser-frame";
import { getPublishedProjects } from "@/lib/data/projects";
import { displayHost } from "@/lib/project-features";
import { siteConfig } from "@/lib/site";

// Perché scegliere me: tre promesse concrete, legate al modo in cui lavoro
const promises = [
  {
    title: "Un unico referente",
    text: "Dall'analisi alla messa online parli sempre con chi sviluppa il progetto.",
  },
  {
    title: "Su misura, niente template",
    text: "Ogni sito e ogni gestionale nasce dalle esigenze reali della tua attività.",
  },
  {
    title: "Pensato per durare",
    text: "Codice chiaro, pagine veloci e assistenza anche dopo il lancio.",
  },
];

// Server Component: i dati dei progetti arrivano dalla cache, nessun JavaScript nel browser.
// L'<h1> è l'elemento LCP: non viene animato, così compare subito.
export async function Hero() {
  const projects = await getPublishedProjects();
  // Gli screenshot dei lavori veri sono il "visual" della hero.
  // In primo piano l'ultimo progetto in evidenza: il primo apre già la sezione Progetti
  const withCover = projects.filter((p) => p.cover !== null);
  const featured = withCover.filter((p) => p.featured);
  const main = featured.at(-1) ?? withCover[0];
  const second = withCover.find((p) => p !== main);

  return (
    <section aria-labelledby="hero-title" className="relative isolate -mt-[4.5rem] overflow-hidden pt-[4.5rem]">
      {/* -mt/pt: la hero passa sotto la navbar trasparente, così il bagliore parte dal bordo superiore */}
      {/* Bagliore del brand, statico: gradienti radiali (niente blur) → costo minimo */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute -top-[22rem] left-1/2 h-[46rem] w-[70rem] -translate-x-1/2 bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--accent)_24%,transparent),transparent)]" />
        <div className="absolute top-40 -right-40 size-[36rem] bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--accent-2)_16%,transparent),transparent)]" />
        {/* Linea di luce che chiude la hero */}
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 pt-16 pb-20 sm:px-8 sm:pt-24 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:pt-28 lg:pb-28">
        {/* Testo */}
        <div>
          <p className="inline-flex items-center gap-2.5 rounded-full border border-border bg-surface/70 py-1.5 pr-4 pl-2 text-xs font-medium text-muted backdrop-blur motion-safe:animate-fade-up">
            <span className="relative flex size-5 items-center justify-center rounded-full bg-emerald-500/15" aria-hidden="true">
              <span className="absolute size-2 rounded-full bg-emerald-500 opacity-60 motion-safe:animate-ping" />
              <span className="relative size-2 rounded-full bg-emerald-500" />
            </span>
            Disponibile per nuovi progetti
          </p>

          <h1
            id="hero-title"
            className="mt-8 text-[2.4rem] leading-[1.06] font-medium tracking-[-0.035em] text-balance sm:text-[3.3rem] lg:text-[3.75rem]"
          >
            Trasformo le tue idee in <span className="text-gradient">siti, web app e gestionali</span> che lavorano per te.
          </h1>

          <p
            className="mt-7 max-w-xl text-lg leading-relaxed text-pretty text-muted motion-safe:animate-fade-up"
            style={{ animationDelay: "80ms" }}
          >
            Sono {siteConfig.name}, sviluppatore web full-stack. Aiuto privati,
            professionisti e aziende a portare online la propria attività con
            prodotti digitali veloci, affidabili e semplici da usare, seguendo
            ogni progetto dall&apos;idea alla messa online.
          </p>

          <div
            className="mt-10 flex flex-col gap-3 sm:flex-row motion-safe:animate-fade-up"
            style={{ animationDelay: "160ms" }}
          >
            <ButtonLink href="/#contact" arrow>
              Parliamo del tuo progetto
            </ButtonLink>
            <ButtonLink href="/#projects" variant="secondary">
              Scopri i miei lavori
            </ButtonLink>
          </div>
        </div>

        {/* Visual: anteprime dei progetti reali, composte in modo asimmetrico */}
        <div
          className="relative mx-auto w-full max-w-xl motion-safe:animate-fade-up lg:max-w-none"
          style={{ animationDelay: "220ms" }}
        >
          {main ? (
            <>
              <BrowserFrame
                label={displayHost(main.liveUrl) ?? main.title}
                className="ring-glow relative z-10 lg:ml-8"
              >
                <div className="relative aspect-[16/10]">
                  <Image
                    src={main.cover!.src}
                    alt={main.cover!.alt}
                    fill
                    priority
                    sizes="(min-width: 1024px) 600px, 92vw"
                    quality={90}
                    placeholder={main.cover!.blurDataURL ? "blur" : "empty"}
                    blurDataURL={main.cover!.blurDataURL ?? undefined}
                    className="object-cover object-top"
                  />
                </div>
              </BrowserFrame>

              {second && (
                <BrowserFrame className="absolute -bottom-10 -left-3 z-20 hidden w-[52%] sm:block lg:-bottom-14 lg:-left-6">
                  <div className="relative aspect-[16/10]">
                    <Image
                      src={second.cover!.src}
                      alt=""
                      fill
                      sizes="320px"
                      quality={75}
                      className="object-cover object-top"
                    />
                  </div>
                </BrowserFrame>
              )}

              {/* Badge flottanti: cosa c'è dietro un progetto */}
              <FloatingBadge className="-top-5 right-2 sm:-right-2" delay="0s">
                <Dot /> Online e veloce
              </FloatingBadge>
              <FloatingBadge className="right-4 -bottom-7 sm:right-10" delay="1.2s">
                <span className="font-mono text-accent">{"</>"}</span> Codice su misura
              </FloatingBadge>
            </>
          ) : (
            <AbstractPreview />
          )}
        </div>
      </div>

      {/* Perché scegliere me */}
      <div className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 lg:pb-24">
        <ul className="grid gap-4 sm:grid-cols-3">
          {promises.map((item, index) => (
            // Niente animazione allo scroll: sono già visibili al caricamento,
            // con lo scroll-reveal restavano semitrasparenti in cima alla pagina
            <li
              key={item.title}
              className="rounded-2xl border border-border bg-surface/80 p-6 transition-colors duration-300 hover:border-accent/40 motion-safe:animate-fade-up sm:p-7"
              style={{ animationDelay: `${300 + index * 80}ms` }}
            >
              <p className="font-mono text-xs text-accent">0{index + 1}</p>
              <p className="mt-3 text-lg font-medium tracking-tight text-foreground">{item.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-pretty text-foreground/75">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Dot() {
  return <span aria-hidden="true" className="size-2 rounded-full bg-emerald-500" />;
}

function FloatingBadge({
  className,
  delay,
  children,
}: {
  className: string;
  delay: string;
  children: React.ReactNode;
}) {
  return (
    <p
      aria-hidden="true"
      className={`absolute z-30 inline-flex items-center gap-2 rounded-full border border-border bg-surface/90 px-4 py-2 text-xs font-medium text-foreground shadow-xl shadow-black/10 backdrop-blur motion-safe:animate-float ${className}`}
      style={{ animationDelay: delay }}
    >
      {children}
    </p>
  );
}

// Quando non ci sono ancora screenshot: anteprima astratta di un'interfaccia
function AbstractPreview() {
  return (
    <BrowserFrame label="iltuoprogetto.it" className="ring-glow lg:ml-8">
      <div aria-hidden="true" className="grid aspect-[16/10] grid-cols-[30%_1fr] gap-4 bg-background p-5">
        <div className="space-y-2.5 rounded-xl bg-surface p-4">
          {[70, 90, 60, 80, 50].map((w) => (
            <div key={w} className="h-2 rounded-full bg-foreground/10" style={{ width: `${w}%` }} />
          ))}
        </div>
        <div className="grid grid-rows-[auto_1fr] gap-4">
          <div className="grid grid-cols-3 gap-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-14 rounded-xl bg-surface p-3">
                <div className="h-2 w-1/2 rounded-full bg-accent/50" />
              </div>
            ))}
          </div>
          <div className="rounded-xl bg-gradient-to-br from-accent/25 to-accent-2/10" />
        </div>
      </div>
    </BrowserFrame>
  );
}
