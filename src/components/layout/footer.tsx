import { cacheLife } from "next/cache";

import Link from "next/link";
import Script from "next/script";

import { siteConfig } from "@/lib/site";

// Con Cache Components (Next.js 16) un valore che cambia nel tempo come new Date()
// va messo in cache esplicitamente: l'anno viene calcolato al build e
// ricalcolato al massimo una volta al giorno, così la pagina resta statica.
async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

const socialLinks = [
  { label: "GitHub", href: siteConfig.links.github, external: true },
  { label: "LinkedIn", href: siteConfig.links.linkedin, external: true },
  { label: "Email", href: `mailto:${siteConfig.email}`, external: false },
].filter((link) => !link.href.includes("tuo-")); // niente link segnaposto

const legalLinks = [
  { label: "Privacy Policy", href: siteConfig.privacyPolicyUrl },
  { label: "Cookie Policy", href: siteConfig.cookiePolicyUrl },
];

export function Footer() {
  return (
    <footer className="mt-auto">
      {/* Script ufficiale di iubenda: trasforma i link con la classe "iubenda-embed"
          (qui nel footer e nel consenso del form) aggiungendo i suoi elementi.
          Va caricato DOPO l'idratazione di React: se modifica l'HTML prima,
          React trova un DOM diverso da quello del server ed esce l'errore
          "Hydration failed". lazyOnload lo carica quando il browser è libero,
          a idratazione finita, una sola volta e senza rallentare la pagina.
          (afterInteractive non basta: può partire a idratazione ancora in corso) */}
      <Script id="iubenda" src="https://cdn.iubenda.com/iubenda.js" strategy="lazyOnload" />

      <div className="mx-auto max-w-7xl px-5 pt-20 pb-10 sm:px-8">
        {/* Parte alta: firma e navigazione */}
        <div className="grid gap-12 border-b border-border pb-14 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="text-3xl font-medium tracking-[-0.03em] text-balance text-foreground sm:text-4xl">
              Diamo forma alla tua <span className="text-gradient">prossima idea</span>.
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="group mt-6 inline-flex max-w-full items-center gap-2 break-all text-muted transition-colors hover:text-foreground"
            >
              {siteConfig.email}
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none">
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            </a>
          </div>

          <nav aria-label="Sezioni del sito" className="md:col-span-3">
            <p className="text-sm font-medium text-foreground">Sezioni</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="rounded-sm text-muted transition-colors hover:text-foreground">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className="text-sm font-medium text-foreground">Contatti</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    {...(link.external && {
                      target: "_blank",
                      rel: "noopener noreferrer",
                    })}
                    className="rounded-sm text-muted transition-colors hover:text-foreground"
                  >
                    {link.label}
                    {link.external && (
                      <span className="sr-only"> (si apre in una nuova scheda)</span>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Parte bassa: copyright e documenti legali */}
        <div className="flex flex-col items-center gap-4 pt-8 text-center text-sm text-muted md:flex-row md:justify-between md:text-left">
          <p>
            © <CurrentYear /> {siteConfig.name}. Tutti i diritti riservati.
          </p>

          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            {/* Pulsanti ufficiali iubenda: bianco con il tema chiaro, nero con lo scuro.
                Ci sono entrambi nell'HTML, ma lo span con display:none nasconde quello
                che non serve (anche agli screen reader, quindi niente link doppi). */}
            {legalLinks.map((link) => (
              <li key={link.label} className="flex items-center">
                <span className="dark:hidden">
                  <a href={link.href} title={link.label} className="iubenda-white iubenda-noiframe iubenda-embed">
                    {link.label}
                  </a>
                </span>
                <span className="hidden dark:inline">
                  <a href={link.href} title={link.label} className="iubenda-black iubenda-noiframe iubenda-embed">
                    {link.label}
                  </a>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
