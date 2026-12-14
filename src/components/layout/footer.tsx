import { cacheLife } from "next/cache";

import Link from "next/link";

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
    <footer className="mt-auto border-t border-border">
      {/* Script ufficiale di iubenda (lo stesso del codice di integrazione).
          React 19 lo inserisce nell'HTML della pagina, lo carica una sola volta
          e in modo asincrono: non rallenta il sito. È lui che trasforma i link
          con la classe "iubenda-embed" e che lo scanner di iubenda cerca. */}
      <script src="https://cdn.iubenda.com/iubenda.js" async />

      <div className="mx-auto w-full max-w-6xl px-6 pt-14 pb-10 sm:px-10">
        {/* Parte alta: firma e navigazione */}
        <div className="grid gap-10 pb-14 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="font-medium text-foreground">{siteConfig.name}</p>
            <p className="mt-1 text-sm text-muted">{siteConfig.role}</p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-6 inline-block max-w-full text-sm break-all text-foreground underline decoration-border underline-offset-[6px] transition-[text-decoration-color] hover:decoration-accent"
            >
              {siteConfig.email}
            </a>
          </div>

          <nav aria-label="Sezioni del sito" className="md:col-span-3">
            <ul className="space-y-2.5 text-sm">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="rounded-sm text-muted transition-colors hover:text-foreground">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="space-y-2.5 text-sm md:col-span-3">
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

        {/* Parte bassa: copyright e documenti legali */}
        <div className="flex flex-col items-start gap-4 border-t border-border pt-8 text-sm text-muted md:flex-row md:items-center md:justify-between">
          <p>
            © <CurrentYear /> {siteConfig.name}. Tutti i diritti riservati.
          </p>

          <ul className="flex flex-wrap gap-x-5 gap-y-2">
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
