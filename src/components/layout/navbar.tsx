import Image from "next/image";
import Link from "next/link";

import { siteConfig } from "@/lib/site";
import { DesktopNav } from "./desktop-nav";
import { MobileMenu } from "./mobile-menu";
import { ThemeToggle } from "./theme-toggle";

// Server Component: logo e struttura sono HTML statico,
// solo link (scroll-spy), menu mobile e toggle del tema sono client.
export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur-xl">
      {/* Barra di avanzamento dello scroll (solo CSS, vedi .scroll-progress) */}
      <span
        aria-hidden="true"
        className="scroll-progress absolute inset-x-0 bottom-[-1px] h-px origin-left scale-x-0 bg-accent"
      />

      <nav
        aria-label="Navigazione principale"
        className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-6 sm:px-10"
      >
        {/* Logo: icona chiara o scura in base al tema */}
        <Link href="/" className="group flex items-center gap-3 rounded-sm">
          <Image
            src="/brand/icona-chiara-512.png"
            alt="Logo"
            width={36}
            height={36}
            unoptimized
            priority
            className="size-9 shrink-0 object-contain dark:hidden"
          />
          <Image
            src="/brand/icona-scura-512.png"
            alt="Logo"
            width={36}
            height={36}
            unoptimized
            priority
            className="hidden size-9 shrink-0 object-contain dark:block"
          />
          <span className="hidden text-sm font-medium text-foreground lg:block">{siteConfig.name}</span>
          <span className="sr-only lg:hidden">{siteConfig.name}, torna alla home</span>
        </Link>

        <DesktopNav items={siteConfig.nav} />

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <Link
            href="/#contact"
            className="ml-2 hidden items-center rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors duration-200 hover:border-foreground md:inline-flex"
          >
            Contattami
          </Link>
          <MobileMenu items={siteConfig.nav} />
        </div>
      </nav>
    </header>
  );
}
