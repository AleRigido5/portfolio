"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { ThemeToggle } from "@/components/layout/theme-toggle";
import { logout } from "@/app/gestione-ar/_actions/auth-actions";
import { ADMIN_PATH } from "@/lib/admin/config";
import { Icon, type IconName } from "./icons";

const GROUPS: { label: string; items: { href: string; label: string; icon: IconName }[] }[] = [
  {
    label: "Generale",
    items: [
      { href: ADMIN_PATH, label: "Dashboard", icon: "dashboard" },
      { href: `${ADMIN_PATH}/messaggi`, label: "Messaggi", icon: "inbox" },
    ],
  },
  {
    label: "Contenuti del sito",
    items: [
      { href: `${ADMIN_PATH}/progetti`, label: "Progetti", icon: "folder" },
      { href: `${ADMIN_PATH}/competenze`, label: "Competenze", icon: "code" },
      { href: `${ADMIN_PATH}/esperienze`, label: "Esperienze", icon: "briefcase" },
    ],
  },
];

function Logo() {
  return (
    <Link href={ADMIN_PATH} className="flex items-center gap-3 rounded-md">
      <span className="flex size-9 items-center justify-center rounded-lg border border-border bg-background">
        <Image src="/brand/icona-chiara-512.png" alt="" width={28} height={28} className="size-6 object-contain dark:hidden" />
        <Image src="/brand/icona-scura-512.png" alt="" width={28} height={28} className="hidden size-6 object-contain dark:block" />
      </span>
      <span className="leading-tight">
        <span className="block text-sm font-semibold text-foreground">Pannello</span>
        <span className="block text-xs text-muted">ar-webdev.it</span>
      </span>
    </Link>
  );
}

export function AdminSidebar({ email, newMessages }: { email: string; newMessages: number }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false); // menu su mobile
  const isActive = (href: string) =>
    href === ADMIN_PATH ? pathname === ADMIN_PATH : pathname.startsWith(href);
  const initial = email.charAt(0).toUpperCase();

  return (
    <aside className="sticky top-0 z-40 border-b border-border bg-surface/95 backdrop-blur lg:flex lg:h-dvh lg:flex-col lg:border-r lg:border-b-0">
      {/* Intestazione: logo (+ pulsante menu su mobile) */}
      <div className="flex h-16 items-center justify-between px-4 lg:px-5">
        <Logo />
        <div className="flex items-center gap-1 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="admin-nav"
            className="inline-flex size-10 items-center justify-center rounded-md text-muted transition-colors hover:bg-background hover:text-foreground"
          >
            <Icon name={open ? "close" : "menu"} className="size-5" />
            <span className="sr-only">{open ? "Chiudi il menu" : "Apri il menu"}</span>
          </button>
        </div>
      </div>

      {/* Navigazione: sempre visibile da lg, a comparsa su mobile */}
      <div id="admin-nav" className={`${open ? "block" : "hidden"} border-t border-border lg:flex lg:flex-1 lg:flex-col lg:border-t-0`}>
        <nav aria-label="Navigazione admin" className="space-y-6 px-3 py-4 lg:flex-1 lg:overflow-y-auto">
          {GROUPS.map((group) => (
            <div key={group.label}>
              <p className="px-3 pb-2 text-[0.7rem] font-medium tracking-wider text-muted uppercase">{group.label}</p>
              <ul className="space-y-0.5">
                {group.items.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={`relative flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors ${
                          active
                            ? "bg-background font-medium text-foreground shadow-sm ring-1 ring-border"
                            : "text-muted hover:bg-background/60 hover:text-foreground"
                        }`}
                      >
                        {active && (
                          <span aria-hidden="true" className="absolute top-2 bottom-2 -left-3 w-0.5 rounded-full bg-accent" />
                        )}
                        <Icon name={item.icon} className={`size-4 ${active ? "text-accent" : ""}`} />
                        {item.label}
                        {item.icon === "inbox" && newMessages > 0 && (
                          <span className="ml-auto rounded-md bg-accent px-1.5 py-0.5 text-[0.68rem] font-semibold text-accent-foreground tabular-nums">
                            {newMessages}
                            <span className="sr-only"> nuovi</span>
                          </span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}

          <div>
            <p className="px-3 pb-2 text-[0.7rem] font-medium tracking-wider text-muted uppercase">Sito</p>
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-muted transition-colors hover:bg-background/60 hover:text-foreground"
            >
              <Icon name="globe" />
              Apri il sito
              <Icon name="external" className="ml-auto size-3.5" />
              <span className="sr-only">(si apre in una nuova scheda)</span>
            </a>
          </div>
        </nav>

        {/* Utente collegato, tema ed uscita */}
        <div className="border-t border-border p-3">
          <div className="flex items-center gap-3 rounded-md px-2 py-2">
            <span
              aria-hidden="true"
              className="flex size-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-2 text-xs font-semibold text-accent-foreground"
            >
              {initial}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-foreground">Amministratore</p>
              <p className="truncate text-xs text-muted" title={email}>{email}</p>
            </div>
            <div className="hidden lg:block">
              <ThemeToggle />
            </div>
          </div>
          <form action={logout} className="mt-1">
            <button
              type="submit"
              className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm text-muted transition-colors hover:bg-red-500/10 hover:text-red-700 dark:hover:text-red-400"
            >
              <Icon name="logout" />
              Esci
            </button>
          </form>
        </div>
      </div>
    </aside>
  );
}
