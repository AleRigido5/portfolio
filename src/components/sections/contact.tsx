import { container } from "@/components/ui/section-heading";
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
    <section id="contact" aria-labelledby="contact-title" className="border-t border-border">
      <div className={`${container} py-24 lg:py-36`}>
        <p className="reveal flex items-baseline gap-3 text-sm text-muted">
          <span className="font-mono text-xs text-accent">05</span>
          Contatti
        </p>

        <h2
          id="contact-title"
          className="reveal mt-8 max-w-4xl text-[2.5rem] leading-[1.06] font-medium tracking-[-0.04em] text-balance text-foreground sm:text-[3.6rem] lg:text-[4.5rem]"
        >
          Hai un progetto in mente? <span className="text-muted">Parliamone.</span>
        </h2>

        <div className="mt-16 grid gap-16 lg:mt-24 lg:grid-cols-12 lg:gap-8">
          <div className="reveal lg:col-span-4">
            <p className="text-lg leading-relaxed text-pretty text-muted">
              Ti serve un sito web, una web app o un gestionale su misura?
              Raccontami di cosa hai bisogno: richiedere informazioni o un
              preventivo è semplice.
            </p>

            <ol className="mt-10 border-t border-border">
              {nextSteps.map((step, index) => (
                <li key={step} className="flex gap-4 border-b border-border py-4 text-sm leading-relaxed text-foreground">
                  <span className="font-mono text-xs text-muted pt-0.5">{index + 1}</span>
                  {step}
                </li>
              ))}
            </ol>

            <p className="mt-12 text-sm text-muted">Preferisci l&apos;email?</p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-2 inline-block max-w-full text-lg break-all text-foreground underline decoration-border underline-offset-[6px] transition-[text-decoration-color] hover:decoration-accent"
            >
              {siteConfig.email}
            </a>
            <p className="mt-4 text-sm text-muted">Italia · lavoro da remoto</p>
          </div>

          <div className="reveal lg:col-span-7 lg:col-start-6" style={{ "--i": 1 } as React.CSSProperties}>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
