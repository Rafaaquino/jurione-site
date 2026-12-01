/**
 * Tipos globais para o projeto
 */

// Google Tag Manager dataLayer e gtag.js
interface Window {
  // O gtag.js empilha o objeto `arguments` (IArguments); o GTM, objetos com `event`.
  dataLayer?: Array<
    | {
        event: string;
        [key: string]: unknown;
      }
    | IArguments
  >;
  gtag?: (...args: unknown[]) => void;
}
