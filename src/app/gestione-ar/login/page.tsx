import type { Metadata } from "next";
import Image from "next/image";

import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Accesso" };

export default function LoginPage() {
  return (
    <main className="grid flex-1 lg:grid-cols-2">
      {/* Pannello del marchio (solo desktop) */}
      <div className="relative hidden overflow-hidden border-r border-border bg-surface lg:flex lg:flex-col lg:justify-between lg:p-12">
        <div
          aria-hidden="true"
          className="absolute -top-40 -left-40 size-[36rem] bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--accent)_22%,transparent),transparent)]"
        />
        <div
          aria-hidden="true"
          className="absolute -right-32 -bottom-48 size-[32rem] bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--accent-2)_16%,transparent),transparent)]"
        />
        <div className="relative flex items-center gap-3">
          <Image src="/brand/icona-chiara-512.png" alt="" width={40} height={40} className="size-10 dark:hidden" />
          <Image src="/brand/icona-scura-512.png" alt="" width={40} height={40} className="hidden size-10 dark:block" />
          <span className="text-sm font-medium text-foreground">ar-webdev.it</span>
        </div>
        <div className="relative max-w-md">
          <p className="text-3xl leading-tight font-semibold tracking-tight text-foreground">
            Pannello di gestione del portfolio.
          </p>
          <p className="mt-4 text-muted">
            Progetti, competenze, esperienze e messaggi ricevuti dal sito, in un unico posto.
          </p>
        </div>
        <p className="relative text-xs text-muted">Area riservata · accesso protetto</p>
      </div>

      {/* Form */}
      <div className="flex items-center justify-center px-4 py-16 sm:px-8">
        <div className="w-full max-w-sm">
          <div className="flex lg:hidden">
            <Image src="/brand/icona-chiara-512.png" alt="" width={44} height={44} className="dark:hidden" />
            <Image src="/brand/icona-scura-512.png" alt="" width={44} height={44} className="hidden dark:block" />
          </div>
          <h1 className="mt-6 text-2xl font-semibold tracking-tight text-foreground lg:mt-0">Accedi</h1>
          <p className="mt-2 text-sm text-muted">Inserisci le credenziali per gestire i contenuti del sito.</p>

          <LoginForm />
        </div>
      </div>
    </main>
  );
}
