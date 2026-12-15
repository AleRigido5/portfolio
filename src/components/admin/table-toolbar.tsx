"use client";

import { Icon } from "./icons";

/** Barra sopra le tabelle: ricerca, filtri a pillole e conteggio dei risultati */
export function TableToolbar({
  query,
  onQuery,
  placeholder,
  filters,
  active,
  onFilter,
  count,
  noun,
}: {
  query: string;
  onQuery: (value: string) => void;
  placeholder: string;
  filters?: { value: string; label: string; count: number }[];
  active?: string;
  onFilter?: (value: string) => void;
  count: number;
  noun: [singular: string, plural: string];
}) {
  return (
    <div className="flex flex-col gap-3 border-b border-border px-4 py-3 sm:flex-row sm:items-center sm:px-5">
      <label className="relative flex-1 sm:max-w-xs">
        <span className="sr-only">{placeholder}</span>
        <Icon name="search" className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" />
        <input
          type="search"
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          placeholder={placeholder}
          className="block w-full rounded-md border border-border bg-background py-1.5 pr-3 pl-9 text-sm text-foreground shadow-sm placeholder:text-muted/60 focus:border-accent focus:ring-[3px] focus:ring-accent/20 focus:outline-none"
        />
      </label>

      {filters && onFilter && (
        <div role="group" aria-label="Filtra" className="flex flex-wrap gap-1">
          {filters.map((filter) => {
            const pressed = filter.value === active;
            return (
              <button
                key={filter.value}
                type="button"
                aria-pressed={pressed}
                onClick={() => onFilter(filter.value)}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  pressed ? "bg-foreground text-background" : "text-muted hover:bg-background hover:text-foreground"
                }`}
              >
                {filter.label}
                <span className={`tabular-nums ${pressed ? "opacity-70" : "opacity-60"}`}>{filter.count}</span>
              </button>
            );
          })}
        </div>
      )}

      <p aria-live="polite" className="text-xs text-muted sm:ml-auto">
        {count} {count === 1 ? noun[0] : noun[1]}
      </p>
    </div>
  );
}

/** Intestazione di colonna ordinabile */
export function SortHeader({
  label,
  active,
  direction,
  onClick,
  className = "",
}: {
  label: string;
  active: boolean;
  direction: "asc" | "desc";
  onClick: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Ordina per ${label.toLowerCase()}`}
      className={`inline-flex items-center gap-1 rounded-sm text-left transition-colors hover:text-foreground ${active ? "text-foreground" : ""} ${className}`}
    >
      {label}
      <span aria-hidden="true" className={`text-[0.65rem] ${active ? "opacity-100" : "opacity-40"}`}>
        {active ? (direction === "asc" ? "↑" : "↓") : "↕"}
      </span>
    </button>
  );
}

/** Riga mostrata quando ricerca o filtri non trovano nulla */
export function NoResults({ onReset }: { onReset: () => void }) {
  return (
    <div className="px-5 py-12 text-center text-sm text-muted">
      Nessun risultato.{" "}
      <button type="button" onClick={onReset} className="font-medium text-accent hover:underline">
        Azzera i filtri
      </button>
    </div>
  );
}
