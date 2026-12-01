/**
 * Consentimento de cookies do site. Lógica pura (sem React, sem `window`), para ser testada em Node.
 *
 * Categorias: "necessários" (sempre ativos, não dependem de consentimento) e as duas que dependem da escolha do
 * visitante: `analytics` (Google Analytics) e `marketing` (Google Ads / medição de campanhas).
 * Antes de qualquer escolha, nenhum script de análise ou publicidade é carregado (ver `google-tags.ts`).
 */

export const CONSENT_STORAGE_KEY = "jurione_cookie_consent";
/** Muda quando as categorias ou o texto mudarem de forma que exija nova escolha. */
export const CONSENT_VERSION = 1;
/** Depois deste prazo a escolha deixa de valer e o banner volta a perguntar. */
export const CONSENT_MAX_AGE_DAYS = 365;

export interface ConsentChoice {
  version: number;
  analytics: boolean;
  marketing: boolean;
  /** ISO 8601 */
  decidedAt: string;
}

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export type GoogleConsentValue = "granted" | "denied";

/** Sinais do Consent Mode v2 do Google. */
export interface GoogleConsentState {
  analytics_storage: GoogleConsentValue;
  ad_storage: GoogleConsentValue;
  ad_user_data: GoogleConsentValue;
  ad_personalization: GoogleConsentValue;
}

const DAY_MS = 24 * 60 * 60 * 1000;

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null;

/** Lê e valida o valor salvo. Qualquer coisa fora do formato, de outra versão ou vencida vira `null` (pergunta de novo). */
export function parseConsent(raw: string | null | undefined, now: Date = new Date()): ConsentChoice | null {
  if (!raw) return null;
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!isRecord(data)) return null;
  if (data.version !== CONSENT_VERSION) return null;
  if (typeof data.analytics !== "boolean" || typeof data.marketing !== "boolean") return null;
  if (typeof data.decidedAt !== "string") return null;
  const decidedAt = Date.parse(data.decidedAt);
  if (Number.isNaN(decidedAt)) return null;
  const age = now.getTime() - decidedAt;
  // Data no futuro (relógio errado ou adulterada) também não vale.
  if (age < 0 || age > CONSENT_MAX_AGE_DAYS * DAY_MS) return null;
  return { version: CONSENT_VERSION, analytics: data.analytics, marketing: data.marketing, decidedAt: data.decidedAt };
}

/** Lê a escolha do armazenamento. Armazenamento indisponível ou com erro (modo privado, bloqueio) conta como "sem escolha". */
export function readConsent(storage: StorageLike | null | undefined, now: Date = new Date()): ConsentChoice | null {
  if (!storage) return null;
  try {
    return parseConsent(storage.getItem(CONSENT_STORAGE_KEY), now);
  } catch {
    return null;
  }
}

/** Grava a escolha. Se não for possível gravar, a escolha vale só nesta visita (o objeto é devolvido do mesmo jeito). */
export function saveConsent(
  storage: StorageLike | null | undefined,
  choice: { analytics: boolean; marketing: boolean },
  now: Date = new Date(),
): ConsentChoice {
  const saved: ConsentChoice = {
    version: CONSENT_VERSION,
    analytics: choice.analytics === true,
    marketing: choice.marketing === true,
    decidedAt: now.toISOString(),
  };
  try {
    storage?.setItem(CONSENT_STORAGE_KEY, JSON.stringify(saved));
  } catch {
    // sem gravação, o banner volta a aparecer na próxima visita
  }
  return saved;
}

export const hasAnyConsent = (choice: Pick<ConsentChoice, "analytics" | "marketing">): boolean =>
  choice.analytics || choice.marketing;

/** Estado do Consent Mode a partir da escolha: cada categoria só libera os sinais que ela cobre. */
export function toGoogleConsent(choice: Pick<ConsentChoice, "analytics" | "marketing">): GoogleConsentState {
  const analytics: GoogleConsentValue = choice.analytics ? "granted" : "denied";
  const marketing: GoogleConsentValue = choice.marketing ? "granted" : "denied";
  return {
    analytics_storage: analytics,
    ad_storage: marketing,
    ad_user_data: marketing,
    ad_personalization: marketing,
  };
}

/** Nomes de cookies do Google que devem ser apagados quando a categoria é recusada ou revogada. */
export const GOOGLE_COOKIE_PATTERNS = {
  analytics: /^(_ga|_gid|_gat)(_|$)/,
  marketing: /^(_gcl_|_gac_|IDE$|test_cookie$)/,
} as const;

/**
 * Domínios em que um cookie do Google pode ter sido gravado a partir do host atual: o próprio host e cada domínio
 * pai com ao menos dois rótulos (o Google grava `_ga` em `.jurione.com.br`, mesmo a partir de `www`). Para apagar um
 * cookie é preciso indicar o mesmo domínio em que ele foi gravado. Host sem ponto ou IP: só o próprio host.
 */
export function cookieDomainCandidates(hostname: string): string[] {
  const host = (hostname ?? "").toLowerCase().trim();
  if (!host) return [];
  if (!host.includes(".") || /^\d{1,3}(\.\d{1,3}){3}$/.test(host)) return [host];
  const labels = host.split(".");
  const domains = [host, `.${host}`];
  for (let start = 1; start <= labels.length - 2; start += 1) domains.push(`.${labels.slice(start).join(".")}`);
  return domains;
}

/** Dos nomes de cookie informados, quais devem ser apagados dada a escolha atual. */
export function cookiesToDelete(names: readonly string[], choice: Pick<ConsentChoice, "analytics" | "marketing">): string[] {
  return names.filter(
    (name) =>
      (!choice.analytics && GOOGLE_COOKIE_PATTERNS.analytics.test(name)) ||
      (!choice.marketing && GOOGLE_COOKIE_PATTERNS.marketing.test(name)),
  );
}
