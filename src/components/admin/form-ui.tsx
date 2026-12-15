"use client";

import { startTransition, useActionState, useEffect, useId, useRef } from "react";
import { useFormStatus } from "react-dom";

import { initialFormState, type FormState } from "@/lib/validations/admin-schemas";
import { Icon, type IconName } from "./icons";

// =============================================================
//  Componenti e hook condivisi dai form dell'admin
// =============================================================

export const inputClass =
  "block w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground shadow-sm placeholder:text-muted/60 transition-[border-color,box-shadow] hover:border-foreground/20 focus:border-accent focus:ring-[3px] focus:ring-accent/20 focus:outline-none aria-[invalid=true]:border-red-500 aria-[invalid=true]:focus:ring-red-500/20";

type Action = (state: FormState, formData: FormData) => Promise<FormState>;

/**
 * useActionState + invio manuale: in caso di errore i campi restano compilati
 * (React 19 svuoterebbe il form) e il focus va sul primo campo non valido.
 */
export function useAdminForm(action: Action) {
  const [state, formAction, pending] = useActionState(action, initialFormState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status === "error") {
      formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    }
  }, [state]);

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => formAction(formData));
  }

  const errorOf = (field: string) => state.fieldErrors?.[field]?.[0];

  // formAction va anche su <form action>: il form funziona pure senza JavaScript
  return { state, formAction, pending, formRef, onSubmit, errorOf };
}

export function Field({
  id,
  label,
  error,
  hint,
  className = "",
  children,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-[0.8rem] font-medium text-foreground">
        {label}
      </label>
      {children}
      {hint && !error && <p className="mt-1.5 text-xs text-muted">{hint}</p>}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-red-700 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}

/** Attributi a11y per un campo con eventuale errore */
export function invalidProps(id: string, error?: string) {
  return {
    id,
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? `${id}-error` : undefined,
  };
}

export function FormMessage({ state }: { state: FormState }) {
  if (!state.message) return null;
  return (
    <p
      role="status"
      className={`rounded-md border px-4 py-3 text-sm ${
        state.status === "success"
          ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300"
          : "border-red-500/30 bg-red-500/10 text-red-800 dark:text-red-300"
      }`}
    >
      {state.message}
    </p>
  );
}

export function SubmitButton({ pending, children }: { pending: boolean; children: React.ReactNode }) {
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex items-center justify-center gap-2 rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background shadow-sm transition-opacity hover:opacity-90 disabled:cursor-wait disabled:opacity-60"
    >
      {pending && (
        <span
          aria-hidden="true"
          className="size-3.5 animate-spin rounded-full border-2 border-current border-t-transparent"
        />
      )}
      {pending ? "Salvataggio…" : children}
    </button>
  );
}

/**
 * Eliminazione con finestra di conferma (elemento <dialog> nativo: focus
 * intrappolato, Esc per chiudere, accessibile). Niente window.confirm.
 */
export function DeleteButton({
  action,
  label = "Elimina",
  title = "Confermi l'eliminazione?",
  description = "L'operazione è definitiva e non può essere annullata.",
}: {
  action: () => Promise<void>;
  label?: string;
  title?: string;
  description?: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-3.5 py-2 text-sm font-medium text-red-700 shadow-sm transition-colors hover:border-red-500/50 hover:bg-red-500/10 dark:text-red-400"
      >
        <Icon name="trash" className="size-4" />
        {label}
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        // Click sullo sfondo: chiude
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="m-auto w-[min(26rem,calc(100vw-2rem))] rounded-xl border border-border bg-surface p-0 text-foreground shadow-2xl backdrop:bg-black/50 backdrop:backdrop-blur-sm open:motion-safe:animate-fade-up"
      >
        <div className="p-6">
          <span className="flex size-10 items-center justify-center rounded-full bg-red-500/10 text-red-600 dark:text-red-400">
            <Icon name="warning" className="size-5" />
          </span>
          <h2 id={titleId} className="mt-4 text-base font-semibold">{title}</h2>
          <p className="mt-1.5 text-sm text-muted">{description}</p>
        </div>
        <form action={action} className="flex justify-end gap-2 border-t border-border bg-background/50 px-6 py-4">
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="rounded-md border border-border bg-surface px-3.5 py-2 text-sm font-medium text-foreground shadow-sm transition-colors hover:bg-background"
          >
            Annulla
          </button>
          <ConfirmDeleteSubmit label={label} />
        </form>
      </dialog>
    </>
  );
}

function ConfirmDeleteSubmit({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex items-center gap-2 rounded-md bg-red-600 px-3.5 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-red-700 disabled:cursor-wait disabled:opacity-70"
    >
      {pending && <Spinner />}
      {pending ? "Eliminazione…" : label}
    </button>
  );
}

function Spinner() {
  return <span aria-hidden="true" className="size-3.5 animate-spin rounded-full border-2 border-current border-t-transparent" />;
}

/**
 * Pulsante che invia una Server Action (es. Pubblica, Archivia) e mostra
 * uno spinner mentre aspetta la risposta.
 */
export function ActionButton({
  action,
  icon,
  label,
  title,
  variant = "secondary",
  className = "",
}: {
  action: () => Promise<void>;
  icon?: IconName;
  label: string;
  title?: string;
  variant?: "secondary" | "ghost";
  className?: string;
}) {
  return (
    <form action={action}>
      <ActionButtonInner icon={icon} label={label} title={title} variant={variant} className={className} />
    </form>
  );
}

function ActionButtonInner({
  icon,
  label,
  title,
  variant,
  className,
}: {
  icon?: IconName;
  label: string;
  title?: string;
  variant: "secondary" | "ghost";
  className: string;
}) {
  const { pending } = useFormStatus();
  const styles = {
    secondary: "border border-border bg-surface text-muted shadow-sm hover:text-foreground",
    ghost: "text-muted hover:bg-background hover:text-foreground",
  };
  return (
    <button
      type="submit"
      disabled={pending}
      title={title}
      className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors disabled:cursor-wait disabled:opacity-60 ${styles[variant]} ${className}`}
    >
      {pending ? <Spinner /> : icon && <Icon name={icon} className="size-3.5" />}
      {label}
    </button>
  );
}

/** Elenco di checkbox per scegliere le tecnologie collegate */
export function TechnologyPicker({
  technologies,
  selected,
  error,
}: {
  technologies: { id: string; name: string }[];
  selected: string[];
  error?: string;
}) {
  return (
    <fieldset>
      <legend className="mb-2 text-[0.8rem] font-medium text-foreground">Tecnologie</legend>
      {technologies.length === 0 ? (
        <p className="text-sm text-muted">Nessuna tecnologia: creane una in Competenze.</p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {technologies.map((tech) => (
            <label key={tech.id} className="cursor-pointer">
              <input
                type="checkbox"
                name="technologies"
                value={tech.id}
                defaultChecked={selected.includes(tech.id)}
                className="peer sr-only"
              />
              <span className="inline-block rounded-md border border-border bg-background px-2.5 py-1 text-xs text-muted transition-colors peer-checked:border-accent peer-checked:bg-accent/10 peer-checked:text-accent peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent hover:border-accent/50">
                {tech.name}
              </span>
            </label>
          ))}
        </div>
      )}
      {error && <p className="mt-1.5 text-xs text-red-700 dark:text-red-400">{error}</p>}
    </fieldset>
  );
}

export function CheckboxField({
  name,
  label,
  defaultChecked,
  hint,
}: {
  name: string;
  label: string;
  defaultChecked?: boolean;
  hint?: string;
}) {
  return (
    <label className="flex cursor-pointer items-start gap-3 rounded-md border border-border bg-background p-3.5 transition-colors hover:border-foreground/20 has-[:checked]:border-accent/40 has-[:checked]:bg-accent/5">
      <input
        type="checkbox"
        name={name}
        defaultChecked={defaultChecked}
        className="mt-0.5 size-4 shrink-0 accent-[var(--accent)]"
      />
      <span>
        <span className="block text-sm font-medium text-foreground">{label}</span>
        {hint && <span className="block text-xs text-muted">{hint}</span>}
      </span>
    </label>
  );
}

/**
 * Sezione di un form in stile "impostazioni": titolo e descrizione a sinistra
 * (da lg in su), campi in una scheda a destra.
 */
export function FormSection({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <fieldset className="grid gap-4 border-b border-border pb-8 last-of-type:border-b-0 lg:grid-cols-[15rem_1fr] lg:gap-10">
      <legend className="sr-only">{title}</legend>
      <div aria-hidden="true">
        <p className="text-sm font-semibold text-foreground">{title}</p>
        {description && <p className="mt-1 text-sm text-muted">{description}</p>}
      </div>
      <div className="space-y-5 rounded-xl border border-border bg-surface p-5 shadow-sm sm:p-6">{children}</div>
    </fieldset>
  );
}

/** Barra dei pulsanti in fondo al form, sempre visibile mentre si scorre */
export function FormActions({ children }: { children: React.ReactNode }) {
  return (
    <div className="sticky bottom-0 z-10 -mx-4 flex items-center justify-end gap-3 border-t border-border bg-background/85 px-4 py-4 backdrop-blur sm:-mx-6 sm:px-6 lg:-mx-10 lg:px-10">
      {children}
    </div>
  );
}
