import { Eyebrow } from "@/components/ui/section-heading";
import { siteConfig } from "@/lib/site";
import { ContactForm } from "./contact-form";

// Cosa succede dopo il primo messaggio: riduce i dubbi prima di scrivere
const nextSteps = [
  "Mi descrivi la tua idea o l'esigenza della tua attività.",
  "Ti rispondo entro 24–48 ore lavorative con una prima valutazione.",
  "Definiamo insieme i passi per iniziare.",
];

// Server Component statico: solo il form è un Client Component
export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="px-2 pb-2 sm:px-4 sm:pb-4">
      <div className="relative isolate overflow-hidden rounded-[2rem] border border-border bg-surface-2 sm:rounded-[2.75rem]">
        {/* Bagliori del brand */}
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <div className="absolute -top-48 -left-40 size-[42rem] bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--accent)_22%,transparent),transparent)]" />
          <div className="absolute -right-40 -bottom-56 size-[40rem] bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--accent-2)_16%,transparent),transparent)]" />
        </div>

        <div className="mx-auto grid max-w-7xl gap-14 px-4 py-24 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-32">
          <div className="reveal lg:col-span-5">
            <Eyebrow index="05">Contatti</Eyebrow>
            <h2
              id="contact-title"
              className="mt-6 text-[2.4rem] leading-[1.06] font-medium tracking-[-0.035em] text-balance text-foreground sm:text-[3.3rem]"
            >
              Hai un progetto in mente? <span className="text-gradient">Parliamone.</span>
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-pretty text-muted">
              Ti serve un sito web, una web app o un gestionale su misura?
              Raccontami di cosa hai bisogno: richiedere informazioni o un
              preventivo è semplice.
            </p>

            <ol className="mt-10 space-y-4">
              {nextSteps.map((step, index) => (
                <li key={step} className="flex gap-4">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-border bg-background font-mono text-xs text-accent">
                    {index + 1}
                  </span>
                  <span className="pt-1 text-sm leading-relaxed text-foreground">{step}</span>
                </li>
              ))}
            </ol>

            <div className="mt-12 border-t border-border pt-8">
              <p className="text-sm text-muted">Preferisci l&apos;email?</p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="group mt-2 inline-flex max-w-full items-center gap-2 text-lg font-medium break-all text-foreground transition-colors hover:text-accent sm:text-xl"
              >
                {siteConfig.email}
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none">
                  <path d="M7 17 17 7M8 7h9v9" />
                </svg>
              </a>
              <p className="mt-4 text-sm text-muted">Italia · lavoro da remoto</p>
            </div>
          </div>

          <div className="reveal lg:col-span-7 lg:pl-6" style={{ "--i": 1 } as React.CSSProperties}>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
