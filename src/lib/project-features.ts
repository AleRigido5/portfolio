/**
 * Dalla descrizione estesa di un progetto ricava l'elenco delle funzionalità:
 * le righe che iniziano con "•", "-" o "*". Il resto del testo resta per la gallery.
 */
export function extractFeatures(description: string | null, max = 5): string[] {
  if (!description) return [];
  return description
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => /^[•\-*]\s+/.test(line))
    .map((line) =>
      line
        .replace(/^[•\-*]\s+/, "")
        .replace(/[;.,]\s*$/, "")
        .replace(/^./, (c) => c.toUpperCase()),
    )
    .slice(0, max);
}

/** "https://www.metheresort.it/prenota" → "metheresort.it" */
export function displayHost(url: string | null): string | undefined {
  if (!url) return undefined;
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return undefined;
  }
}
