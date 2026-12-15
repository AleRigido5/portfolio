import Link from "next/link";

import { Icon, type IconName } from "./icons";

/** Intestazione di pagina: percorso, titolo, descrizione e azioni */
export function PageHeader({
  title,
  description,
  back,
  children,
}: {
  title: string;
  description?: string;
  back?: { href: string; label: string };
  children?: React.ReactNode;
}) {
  return (
    <header className="mb-8 border-b border-border pb-6">
      {back && (
        <Link
          href={back.href}
          className="mb-3 inline-flex items-center gap-1 rounded-sm text-sm text-muted transition-colors hover:text-foreground"
        >
          <Icon name="chevronLeft" className="size-4" />
          {back.label}
        </Link>
      )}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-semibold tracking-tight text-balance text-foreground sm:text-[1.75rem]">{title}</h1>
          {description && <p className="mt-1.5 max-w-2xl text-sm text-muted">{description}</p>}
        </div>
        {children && <div className="flex shrink-0 flex-wrap items-center gap-2">{children}</div>}
      </div>
    </header>
  );
}

const buttonBase =
  "inline-flex items-center justify-center gap-2 rounded-md px-3.5 py-2 text-sm font-medium transition-[background-color,border-color,color,opacity] duration-150";

export const buttonStyles = {
  primary: `${buttonBase} bg-foreground text-background hover:opacity-90`,
  secondary: `${buttonBase} border border-border bg-surface text-foreground shadow-sm hover:bg-background`,
  ghost: `${buttonBase} text-muted hover:bg-surface hover:text-foreground`,
};

export function PrimaryLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className={buttonStyles.primary}>
      <Icon name="plus" className="size-4" />
      {children}
    </Link>
  );
}

/** Contenitore a scheda con intestazione opzionale */
export function Panel({
  title,
  description,
  action,
  children,
  className = "",
  bodyClassName = "",
}: {
  title?: string;
  description?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  bodyClassName?: string;
}) {
  return (
    <section className={`overflow-hidden rounded-xl border border-border bg-surface shadow-sm ${className}`}>
      {(title || action) && (
        <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-4">
          <div>
            {title && <h2 className="text-sm font-semibold text-foreground">{title}</h2>}
            {description && <p className="mt-0.5 text-xs text-muted">{description}</p>}
          </div>
          {action}
        </div>
      )}
      <div className={bodyClassName}>{children}</div>
    </section>
  );
}

export function EmptyState({
  icon = "folder",
  children,
  action,
}: {
  icon?: IconName;
  children: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center rounded-xl border border-dashed border-border bg-surface/50 px-6 py-14 text-center">
      <span className="flex size-11 items-center justify-center rounded-full border border-border bg-surface text-muted">
        <Icon name={icon} className="size-5" />
      </span>
      <p className="mt-4 text-sm text-muted">{children}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function Badge({
  tone = "neutral",
  dot = false,
  children,
}: {
  tone?: "neutral" | "accent" | "success" | "warning" | "danger";
  dot?: boolean;
  children: React.ReactNode;
}) {
  const tones = {
    neutral: "border-border bg-background text-muted",
    accent: "border-accent/25 bg-accent/10 text-accent",
    success: "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
    warning: "border-amber-500/25 bg-amber-500/10 text-amber-700 dark:text-amber-400",
    danger: "border-red-500/25 bg-red-500/10 text-red-700 dark:text-red-400",
  };
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-xs font-medium whitespace-nowrap ${tones[tone]}`}>
      {dot && <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
}

/** Iniziale in un cerchio: usata per mittenti dei messaggi */
export function Avatar({ name, muted = false }: { name: string; muted?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`flex size-9 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${
        muted ? "bg-foreground/5 text-muted" : "bg-accent/15 text-accent"
      }`}
    >
      {name.trim().charAt(0).toUpperCase() || "?"}
    </span>
  );
}
