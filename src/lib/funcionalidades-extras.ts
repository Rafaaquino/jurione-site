/**
 * Funcionalidades extras da vitrine dos planos (cadastradas pelo painel admin).
 * Só vitrine: aparecem nos cards de plano, mas não liberam nem bloqueiam nada no app.
 *
 * Módulo sem dependências de React nem de alias (`@/`) para poder ser testado com `node --test`.
 */

export type GrupoFuncionalidade = "CORE" | "APPS" | "IA" | "OUTROS";

/** Item do catálogo, já resolvido para um plano: `incluido` diz se o plano tem a funcionalidade. */
export interface FuncionalidadeExtraPublica {
  chave: string;
  nome: string;
  grupo: GrupoFuncionalidade;
  ordem: number;
  incluido: boolean;
}

export interface ExtraFeatureItem {
  label: string;
  status: "included" | "unavailable";
}

export interface ExtraFeatureGroup {
  title: string;
  features: ExtraFeatureItem[];
}

/** Título do bloco do card em que cada grupo aparece (os três primeiros já existem no card). */
export const TITULO_DO_GRUPO: Readonly<Record<GrupoFuncionalidade, string>> = {
  CORE: "Core",
  APPS: "Apps disponíveis",
  IA: "IA",
  OUTROS: "Outros",
};

const ORDEM_DOS_GRUPOS: readonly GrupoFuncionalidade[] = ["CORE", "APPS", "IA", "OUTROS"];

/**
 * Junta as extras aos grupos fixos do card: cada extra entra no bloco do seu grupo, depois dos itens fixos.
 * "Outros" só vira um bloco novo quando há algo nele. Não altera a lista recebida.
 */
export function mesclarExtras<G extends { title: string; features: { label: string; status: string }[] }>(
  gruposFixos: G[],
  extras: FuncionalidadeExtraPublica[] | undefined | null
): Array<G | ExtraFeatureGroup> {
  const resultado: Array<G | ExtraFeatureGroup> = gruposFixos.map((g) => ({ ...g, features: [...g.features] }));
  if (!Array.isArray(extras) || extras.length === 0) return resultado;

  for (const grupo of ORDEM_DOS_GRUPOS) {
    const itens = extras
      .filter((e) => e.grupo === grupo)
      .sort((a, b) => a.ordem - b.ordem || a.nome.localeCompare(b.nome, "pt-BR"))
      .map((e): ExtraFeatureItem => ({ label: e.nome, status: e.incluido ? "included" : "unavailable" }));
    if (itens.length === 0) continue;

    const titulo = TITULO_DO_GRUPO[grupo];
    const existente = resultado.find((g) => g.title === titulo);
    if (existente) {
      (existente.features as ExtraFeatureItem[]).push(...itens);
    } else {
      resultado.push({ title: titulo, features: itens });
    }
  }
  return resultado;
}
