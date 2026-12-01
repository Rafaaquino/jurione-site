/**
 * Conteúdo da seção "App do Advogado" da home (`LawyerApp.tsx` e `LawyerAppMock.tsx`).
 *
 * Os textos descrevem só o que o aplicativo faz de fato (ver
 * `mobile/docs/FUNCIONALIDADES_MOBILE_ESCRITORIO.md`). O aplicativo AINDA NÃO está nas lojas:
 * enquanto não estiver, mantenha o "Em breve" e não use selo de App Store ou Google Play nem
 * "baixe agora". Nada aqui é dado real: o mock usa um escritório, clientes e um processo fictícios.
 */

export type AppAdvogadoFeatureId = "prazos" | "publicacoes" | "busca" | "horas";

export type AppAdvogadoChipId = "bloqueio" | "avisos" | "aparelho";

export interface AppAdvogadoFeature {
  id: AppAdvogadoFeatureId;
  title: string;
  description: string;
}

export interface AppAdvogadoChip {
  id: AppAdvogadoChipId;
  label: string;
}

export const APP_ADVOGADO_COPY = {
  eyebrow: "App do Advogado",
  status: "Em breve",
  title: "Prazos e publicações",
  titleHighlight: "no seu bolso",
  description:
    "Estamos preparando o aplicativo do JuriOne para o dia a dia do advogado: ver o que vence, ler publicações, achar um cliente e contar horas entre uma audiência e outra, com o mesmo e-mail e senha que você usa no navegador.",
  cta: "Começar Trial Grátis",
  availability:
    "O aplicativo ainda não está nas lojas. Enquanto isso, o JuriOne funciona no seu navegador.",
  mockCaption: "Exemplo ilustrativo com dados fictícios.",
} as const;

export const APP_ADVOGADO_FEATURES: readonly AppAdvogadoFeature[] = [
  {
    id: "prazos",
    title: "Seu dia na primeira tela",
    description:
      "Seus prazos vencidos, os de hoje e os de amanhã aparecem ao abrir o aplicativo, junto com a agenda do dia do escritório.",
  },
  {
    id: "publicacoes",
    title: "Publicações para ler onde estiver",
    description:
      "Veja as suas publicações ou as do escritório, marque como lidas e abra o processo relacionado.",
  },
  {
    id: "busca",
    title: "Cliente e processo em poucos toques",
    description:
      "Encontre o processo por número, cliente, vara ou comarca. Com o contato do cliente na tela, ligue ou abra o WhatsApp sem copiar o número.",
  },
  {
    id: "horas",
    title: "Horas registradas quando acontecem",
    description:
      "Inicie o cronômetro no processo, que segue contando mesmo com o aplicativo fechado, e envie o lançamento como rascunho para revisar depois.",
  },
];

export const APP_ADVOGADO_CHIPS: readonly AppAdvogadoChip[] = [
  { id: "bloqueio", label: "Bloqueio por biometria opcional" },
  { id: "avisos", label: "Avisos sem dados do processo" },
  { id: "aparelho", label: "Não guarda processos no celular" },
];

export interface AppMockPrazo {
  vencimento: string;
  /** "alerta" é o que vence hoje; "info", o que ainda vai vencer (mesmos tons do aplicativo). */
  tom: "alerta" | "info";
  titulo: string;
  cliente: string;
}

export type AppMockAbaId = "hoje" | "prazos" | "publicacoes" | "buscar" | "mais";

export interface AppMockAba {
  id: AppMockAbaId;
  label: string;
}

export const APP_ADVOGADO_MOCK = {
  /** Mesmo título e corpo do push real: só o tipo do aviso. */
  aviso: {
    app: "JuriOne",
    quando: "agora",
    titulo: "Um prazo vence hoje",
    corpo: "Toque para abrir o aplicativo.",
  },
  saudacao: "Olá, Marina",
  escritorio: "Costa & Barros Advocacia",
  cronometro: { rotulo: "Cronômetro contando", tempo: "0:42:15" },
  prazosTitulo: "Meus prazos urgentes",
  prazos: [
    {
      vencimento: "Vence hoje",
      tom: "alerta",
      titulo: "Juntar comprovante de custas",
      cliente: "Ana Ribeiro",
    },
    {
      vencimento: "Vence amanhã",
      tom: "info",
      titulo: "Manifestação sobre o laudo",
      cliente: "João Martins",
    },
  ] as readonly AppMockPrazo[],
  publicacoes: { titulo: "Publicações", resumo: "2 publicações suas sem ler" },
  agenda: {
    titulo: "Agenda de hoje",
    horario: "14:00",
    evento: "Audiência de instrução",
    detalhe: "João Martins",
  },
  abas: [
    { id: "hoje", label: "Hoje" },
    { id: "prazos", label: "Prazos" },
    { id: "publicacoes", label: "Publicações" },
    { id: "buscar", label: "Buscar" },
    { id: "mais", label: "Mais" },
  ] as readonly AppMockAba[],
} as const;
