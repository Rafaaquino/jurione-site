import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { readConsent, saveConsent } from "@/lib/consent";
import { OPEN_COOKIE_PREFERENCES_EVENT } from "@/lib/cookie-preferences";
import { applyConsent } from "@/lib/google-tags";

type Choice = { analytics: boolean; marketing: boolean };

/** `localStorage` pode lançar (modo privado, bloqueio de dados do site): nesse caso a escolha vale só nesta visita. */
function safeStorage(): Storage | null {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

/**
 * Banner de consentimento de cookies (LGPD, art. 7º, I e art. 8º).
 * - Antes da escolha nenhum script de análise ou publicidade é carregado.
 * - "Aceitar todos" e "Recusar não essenciais" têm o mesmo peso visual: recusar é tão fácil quanto aceitar.
 * - A escolha vale por 12 meses e pode ser alterada em "Preferências de cookies", no rodapé.
 * Não renderiza nada no servidor (pré-renderização), só depois de montar no navegador.
 */
export function CookieConsent() {
  const [open, setOpen] = useState(false);
  const [customizing, setCustomizing] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = readConsent(safeStorage());
    if (saved) applyConsent(saved);
    else setOpen(true);

    const reopen = () => {
      const current = readConsent(safeStorage());
      setAnalytics(current?.analytics ?? false);
      setMarketing(current?.marketing ?? false);
      setCustomizing(true);
      setOpen(true);
      // Só leva o foco para o painel quando o visitante o pediu (não na carga da página).
      requestAnimationFrame(() => panelRef.current?.focus());
    };
    window.addEventListener(OPEN_COOKIE_PREFERENCES_EVENT, reopen);
    return () => window.removeEventListener(OPEN_COOKIE_PREFERENCES_EVENT, reopen);
  }, []);

  const decide = (choice: Choice) => {
    applyConsent(saveConsent(safeStorage(), choice));
    setOpen(false);
    setCustomizing(false);
  };

  if (!open) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[60] p-3 sm:p-4">
      <div
        ref={panelRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="false"
        aria-labelledby="cookie-consent-title"
        aria-describedby="cookie-consent-description"
        className="pointer-events-auto mx-auto max-w-3xl rounded-xl border bg-background p-5 text-foreground shadow-2xl outline-none"
      >
        <h2 id="cookie-consent-title" className="font-display text-lg font-bold">
          Sua privacidade neste site
        </h2>
        <p id="cookie-consent-description" className="mt-2 text-sm text-muted-foreground">
          Usamos cookies necessários para o site funcionar e, com a sua autorização, cookies de estatística e de
          publicidade (Google Analytics e Google Ads). Enquanto você não escolher, nenhum script de análise ou de
          publicidade é carregado. Você pode mudar de ideia quando quiser em &quot;Preferências de cookies&quot;, no
          rodapé. Saiba mais na{" "}
          <a href="/politica-privacidade#cookies" className="text-primary underline underline-offset-2">
            Política de Privacidade
          </a>
          .
        </p>

        {customizing ? (
          <div className="mt-4 space-y-3">
            <div className="flex items-start justify-between gap-4 rounded-lg border p-3">
              <div>
                <p className="text-sm font-semibold">Necessários</p>
                <p className="text-xs text-muted-foreground">
                  Segurança e funcionamento do site e o registro desta escolha. Estão sempre ativos.
                </p>
              </div>
              <Switch checked disabled aria-label="Cookies necessários (sempre ativos)" />
            </div>
            <div className="flex items-start justify-between gap-4 rounded-lg border p-3">
              <div>
                <p className="text-sm font-semibold">Estatística</p>
                <p className="text-xs text-muted-foreground">
                  Google Analytics: nos ajuda a entender como o site é usado, para melhorá-lo.
                </p>
              </div>
              <Switch checked={analytics} onCheckedChange={setAnalytics} aria-label="Cookies de estatística" />
            </div>
            <div className="flex items-start justify-between gap-4 rounded-lg border p-3">
              <div>
                <p className="text-sm font-semibold">Publicidade</p>
                <p className="text-xs text-muted-foreground">
                  Google Ads: mede o resultado das nossas campanhas e permite mostrar anúncios do JuriOne.
                </p>
              </div>
              <Switch checked={marketing} onCheckedChange={setMarketing} aria-label="Cookies de publicidade" />
            </div>
            <div className="flex flex-col gap-2 pt-1 sm:flex-row">
              <Button className="sm:flex-1" onClick={() => decide({ analytics, marketing })}>
                Salvar preferências
              </Button>
              <Button className="sm:flex-1" variant="outline" onClick={() => setCustomizing(false)}>
                Voltar
              </Button>
            </div>
          </div>
        ) : (
          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <Button className="sm:flex-1" onClick={() => decide({ analytics: false, marketing: false })}>
              Recusar não essenciais
            </Button>
            <Button className="sm:flex-1" onClick={() => decide({ analytics: true, marketing: true })}>
              Aceitar todos
            </Button>
            <Button
              className="sm:flex-1"
              variant="outline"
              onClick={() => {
                setAnalytics(false);
                setMarketing(false);
                setCustomizing(true);
              }}
            >
              Personalizar
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
