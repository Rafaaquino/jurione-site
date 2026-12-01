import { cookiesToDelete, cookieDomainCandidates, hasAnyConsent, toGoogleConsent, type ConsentChoice } from "@/lib/consent";

/**
 * Google Analytics, Google Ads e Google Tag Manager.
 *
 * Nada disto é carregado antes de o visitante autorizar: sem consentimento não há requisição ao Google. Os scripts
 * ficavam fixos no `index.html`; agora só entram aqui, depois da escolha, e só no build de produção (o tráfego de
 * desenvolvimento não entra nas métricas, como antes).
 */
const GOOGLE_TAG_IDS = {
  ga4: "G-YLZS2EYW0W",
  ads: "AW-18105291006",
  gtm: "GTM-KXTT7KZ8",
} as const;

let loaded = false;

function ensureGtag(): (...args: unknown[]) => void {
  window.dataLayer = window.dataLayer ?? [];
  if (!window.gtag) {
    window.gtag = function gtag() {
      // O gtag.js só reconhece o objeto `arguments` (um array comum é ignorado).
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
  }
  return window.gtag;
}

function injectScript(src: string): void {
  const script = document.createElement("script");
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

function loadGoogleTags(choice: ConsentChoice): void {
  if (loaded || import.meta.env.MODE !== "production") return;
  loaded = true;
  const gtag = ensureGtag();
  // Consent Mode: o estado inicial é o que o visitante escolheu, definido ANTES de qualquer configuração.
  gtag("consent", "default", toGoogleConsent(choice));
  gtag("js", new Date());
  gtag("config", GOOGLE_TAG_IDS.ga4);
  gtag("config", GOOGLE_TAG_IDS.ads);
  injectScript(`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_TAG_IDS.ga4}`);
  window.dataLayer!.push({ "gtm.start": Date.now(), event: "gtm.js" });
  injectScript(`https://www.googletagmanager.com/gtm.js?id=${GOOGLE_TAG_IDS.gtm}`);
}

/** Apaga os cookies do Google das categorias que não estão (mais) autorizadas, em todos os domínios possíveis. */
function deleteGoogleCookies(choice: ConsentChoice): void {
  const names = document.cookie
    .split(";")
    .map((cookie) => cookie.split("=")[0].trim())
    .filter(Boolean);
  const domains = cookieDomainCandidates(window.location.hostname);
  for (const name of cookiesToDelete(names, choice)) {
    const expired = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
    document.cookie = expired;
    for (const domain of domains) document.cookie = `${expired}; domain=${domain}`;
  }
}

/**
 * Aplica a escolha do visitante: carrega os scripts só se alguma categoria foi autorizada, atualiza o Consent Mode
 * (inclusive para revogar) e apaga os cookies das categorias recusadas.
 */
export function applyConsent(choice: ConsentChoice): void {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  if (hasAnyConsent(choice)) {
    if (loaded) ensureGtag()("consent", "update", toGoogleConsent(choice));
    else loadGoogleTags(choice);
  } else if (loaded) {
    ensureGtag()("consent", "update", toGoogleConsent(choice));
  }
  deleteGoogleCookies(choice);
}
