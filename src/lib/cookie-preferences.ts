/** Evento que reabre o banner de cookies (usado pelo link "Preferências de cookies" do rodapé). */
export const OPEN_COOKIE_PREFERENCES_EVENT = "jurione:open-cookie-preferences";

export function openCookiePreferences(): void {
  if (typeof window !== "undefined") window.dispatchEvent(new Event(OPEN_COOKIE_PREFERENCES_EVENT));
}
