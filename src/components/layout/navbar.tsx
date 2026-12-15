import Image from "next/image";
import Link from "next/link";

import { siteConfig } from "@/lib/site";
import { DesktopNav } from "./desktop-nav";
import { MobileMenu } from "./mobile-menu";
import { ThemeToggle } from "./theme-toggle";

// Server Component: logo e struttura sono HTML statico,
// solo link (scroll-spy), menu mobile e toggle del tema sono client.
// Barra a tutta larghezza: trasparente in cima alla pagina, con sfondo
// sfocato e linea sotto appena si scorre (solo CSS, vedi .nav-bar in globals.css).
export function Navbar() {
  return (
    <header className="nav-bar sticky top-0 z-50 border-b">
      {/* Barra di avanzamento dello scroll (solo CSS, vedi .scroll-progress) */}
      <span
        aria-hidden="true"
        className="scroll-progress absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-gradient-to-r from-accent to-accent-2"
      />

      <nav
        aria-label="Navigazione principale"
        className="mx-auto grid h-[4.5rem] max-w-7xl grid-cols-[1fr_auto] items-center gap-4 px-5 sm:px-8 md:grid-cols-[1fr_auto_1fr]"
      >
        {/* Logo: icona chiara o scura in base al tema */}
        <Link href="/" className="group flex items-center justify-self-start rounded-md">
          <Image
            src="/brand/icona-chiara-512.png"
            alt=""
            width={40}
            height={40}
            unoptimized
            priority
            className="size-10 shrink-0 object-contain transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none dark:hidden"
          />
          <Image
            src="/brand/icona-scura-512.png"
            alt=""
            width={40}
            height={40}
            unoptimized
            priority
            className="hidden size-10 shrink-0 object-contain transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none dark:block"
          />
          <span className="sr-only">{siteConfig.name}, torna alla home</span>
        </Link>

        {/* Link al centro */}
        <DesktopNav items={siteConfig.nav} />

        <div className="flex items-center gap-2 justify-self-end">
          <ThemeToggle />
          <Link
            href="/#contact"
            className="hidden items-center rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-[background-color,color,transform] duration-200 hover:bg-accent hover:text-accent-foreground active:scale-[0.97] md:inline-flex"
          >
            Contattami
          </Link>
          <MobileMenu items={siteConfig.nav} />
        </div>
      </nav>
    </header>
  );
}
