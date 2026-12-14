import Image from "next/image";
import Link from "next/link";

import { siteConfig } from "@/lib/site";
import { DesktopNav } from "./desktop-nav";
import { MobileMenu } from "./mobile-menu";
import { ThemeToggle } from "./theme-toggle";

// Server Component: logo e struttura sono HTML statico,
// solo link (scroll-spy), menu mobile e toggle del tema sono client.
// Barra "a capsula" sospesa sopra la pagina.
export function Navbar() {
  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-4">
      {/* Barra di avanzamento dello scroll (solo CSS, vedi .scroll-progress) */}
      <span
        aria-hidden="true"
        className="scroll-progress fixed inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-accent to-accent-2"
      />

      <nav
        aria-label="Navigazione principale"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 rounded-full border border-border/70 bg-background/75 pr-2 pl-3 shadow-lg shadow-black/[0.03] backdrop-blur-xl sm:pl-4"
      >
        {/* Logo: icona chiara o scura in base al tema */}
        <Link href="/" className="group flex items-center gap-3 rounded-full">
          <Image
            src="/brand/icona-chiara-512.png"
            alt="Logo"
            width={44}
            height={44}
            unoptimized
            priority
            className="size-11 shrink-0 object-contain transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105 motion-reduce:transition-none dark:hidden"
          />
          <Image
            src="/brand/icona-scura-512.png"
            alt="Logo"
            width={44}
            height={44}
            unoptimized
            priority
            className="hidden size-11 shrink-0 object-contain transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105 motion-reduce:transition-none dark:block"
          />
          <span className="hidden text-sm leading-tight lg:block">
            <span className="block font-semibold text-foreground">{siteConfig.name}</span>
            <span className="block text-xs text-muted">{siteConfig.role}</span>
          </span>
          <span className="sr-only lg:hidden">{siteConfig.name}, torna alla home</span>
        </Link>

        <DesktopNav items={siteConfig.nav} />

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <Link
            href="/#contact"
            className="ml-1 hidden items-center rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-[transform,opacity] duration-200 hover:opacity-90 active:scale-[0.97] md:inline-flex"
          >
            Parliamone
          </Link>
          <MobileMenu items={siteConfig.nav} />
        </div>
      </nav>
    </header>
  );
}
