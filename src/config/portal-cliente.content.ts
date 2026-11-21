/**
 * Conteúdo do módulo "Portal do Cliente", compartilhado pela home (`ClientPortal.tsx`)
 * e pela página de campanha (`Campanha.tsx`) para que o texto e o mock não divirjam.
 *
 * Os textos descrevem só o que o Portal do Cliente Final faz de fato (somente leitura,
 * conteúdo liberado pelo escritório, acesso por convite + código no e-mail).
 * Nada aqui é dado real: o mock usa um escritório, um cliente e um processo fictícios.
 */

export type PortalFeatureId =
  | "compartilhar"
  | "acompanhamento"
  | "agenda"
  | "documentos";

export type PortalChipId = "leitura" | "acesso" | "celular";

export interface PortalFeature {
  id: PortalFeatureId;
  title: string;
  description: string;
}

export interface PortalChip {
  id: PortalChipId;
  label: string;
}

export const PORTAL_CLIENTE_COPY = {
  eyebrow: "Portal do Cliente",
  title: "Seu cliente acompanha o processo",
  titleHighlight: "quando quiser",
  description:
    "Libere os processos que você quiser e o seu cliente acompanha andamentos, prazos e documentos num portal próprio, de qualquer lugar — sem precisar ligar para o escritório a cada movimentação.",
  cta: "Começar Trial Grátis",
  mockCaption: "Exemplo ilustrativo com dados fictícios.",
} as const;

export const PORTAL_CLIENTE_FEATURES: readonly PortalFeature[] = [
  {
    id: "compartilhar",
    title: "Você decide o que o cliente vê",
    description:
      "Compartilhe o processo direto do cadastro e convide o cliente por e-mail. Honorários, valor da causa e outras informações sensíveis só aparecem se você liberar — e você vê o portal exatamente como o cliente vê antes de compartilhar.",
  },
  {
    id: "acompanhamento",
    title: "Acompanhamento a qualquer hora",
    description:
      "Linha do tempo com os andamentos, as fases já percorridas e a situação do processo, sempre atualizados, no celular ou no computador.",
  },
  {
    id: "agenda",
    title: "Prazos, audiências e avisos",
    description:
      "O cliente vê as próximas datas que você liberar e recebe aviso de novidades no portal e, se preferir, por e-mail.",
  },
  {
    id: "documentos",
    title: "Documentos e contratos para baixar",
    description:
      "Os arquivos e contratos que você liberar ficam disponíveis para download quando o cliente precisar.",
  },
];

export const PORTAL_CLIENTE_CHIPS: readonly PortalChip[] = [
  { id: "leitura", label: "Somente leitura" },
  { id: "acesso", label: "Convite + código por e-mail" },
  { id: "celular", label: "Funciona no celular" },
];

export interface PortalMockFase {
  label: string;
  /** "feita" já passou, "atual" é a fase em que o processo está, "futura" ainda não chegou. */
  estado: "feita" | "atual" | "futura";
}

export interface PortalMockAndamento {
  data: string;
  titulo: string;
}

export interface PortalMockLiberacao {
  rotulo: string;
  ativo: boolean;
}

export const PORTAL_CLIENTE_MOCK = {
  escritorio: "Costa & Barros Advocacia",
  escritorioInicial: "C",
  subtitulo: "Portal do Cliente",
  avisosNaoLidos: 2,
  saudacao: "Olá, João",
  processo: {
    numero: "0012345-78.2024.5.02.0001",
    area: "Trabalhista",
    situacao: "Em andamento",
  },
  fasesTitulo: "Por onde o processo já passou",
  fases: [
    { label: "Distribuição", estado: "feita" },
    { label: "Contestação", estado: "feita" },
    { label: "Audiência", estado: "atual" },
    { label: "Sentença", estado: "futura" },
  ] as readonly PortalMockFase[],
  proximaData: {
    rotulo: "Próxima data",
    titulo: "Audiência de instrução",
    quando: "em 14 dias",
  },
  andamentosTitulo: "Últimos andamentos",
  andamentos: [
    { data: "18/11", titulo: "Audiência de instrução designada" },
    { data: "05/11", titulo: "Contestação juntada aos autos" },
    { data: "21/10", titulo: "Processo distribuído" },
  ] as readonly PortalMockAndamento[],
  controleTitulo: "Você controla o que o cliente vê",
  liberacoes: [
    { rotulo: "Andamentos", ativo: true },
    { rotulo: "Prazos e audiências", ativo: true },
    { rotulo: "Documentos", ativo: true },
    { rotulo: "Honorários", ativo: false },
    { rotulo: "Valor da causa", ativo: false },
  ] as readonly PortalMockLiberacao[],
  liberadoLabel: "Liberado",
  ocultoLabel: "Oculto",
} as const;
