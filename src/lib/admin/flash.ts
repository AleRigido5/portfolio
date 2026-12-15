import "server-only";

import { cookies } from "next/headers";

import { ADMIN_PATH } from "./config";

// Messaggi "flash": un'azione lascia un avviso, il pannello lo mostra una volta
// sola (componente Toaster) e poi il cookie viene cancellato dal browser.
// Non contiene dati sensibili: solo il testo dell'avviso.
export const FLASH_COOKIE = "ar_admin_flash";

export type FlashTone = "success" | "info" | "danger";
export type Flash = { id: string; message: string; tone: FlashTone };

export async function setFlash(message: string, tone: FlashTone = "success") {
  const value: Flash = { id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, message, tone };
  (await cookies()).set(FLASH_COOKIE, encodeURIComponent(JSON.stringify(value)), {
    path: ADMIN_PATH,
    maxAge: 30,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    httpOnly: false, // il Toaster deve poterlo cancellare dopo averlo mostrato
  });
}

export async function readFlash(): Promise<Flash | null> {
  const raw = (await cookies()).get(FLASH_COOKIE)?.value;
  if (!raw) return null;
  try {
    const parsed = JSON.parse(decodeURIComponent(raw)) as Flash;
    return typeof parsed.message === "string" ? parsed : null;
  } catch {
    return null;
  }
}
