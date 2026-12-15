"use client";

import { startTransition, useActionState, useEffect, useRef, useState } from "react";

import { initialFormState, type FormState } from "@/lib/validations/admin-schemas";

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
 * Pulsante di eliminazione a due passaggi: il primo click chiede conferma,
 * il secondo invia. Niente window.confirm (blocca la pagina).
 */
export function DeleteButton({
  action,
  label = "Elimina",
}: {
  action: () => Promise<void>;
  label?: string;
}) {
  const [confirming, setConfirming] = useState(false);

  useEffect(() => {
    if (!confirming) return;
    const timer = setTimeout(() => setConfirming(false), 4000); // annulla da solo
    return () => clearTimeout(timer);
  }, [confirming]);

  return (
    <form action={action}>
      {/* key diverse: React crea un nuovo elemento invece di trasformare quello cliccato.
          Senza, il primo click (type="button" → "submit") invierebbe già il form */}
      {confirming ? (
        <button
          key="confirm"
          type="submit"
          className="inline-flex items-center rounded-md bg-red-600 px-3.5 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-red-700"
        >
          Conferma eliminazione
        </button>
      ) : (
        <button
          key="ask"
          type="button"
          onClick={() => setConfirming(true)}
          className="inline-flex items-center rounded-md border border-border bg-surface px-3.5 py-2 text-sm font-medium text-red-700 shadow-sm transition-colors hover:border-red-500/50 hover:bg-red-500/10 dark:text-red-400"
        >
          {label}
        </button>
      )}
    </form>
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
