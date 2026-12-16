/**
 * As três perguntas de clique do cadastro de trial. Os códigos são os do backend (config/qualificacaoLead.js) e os textos,
 * os mesmos do cadastro no app (frontend-v2/src/app/auth/models/qualificacao.model.ts).
 */
export type CampoDeQualificacao = "tamanhoEquipe" | "volumeProcessos" | "objetivo";

export interface Qualificacao {
  tamanhoEquipe: string;
  volumeProcessos: string;
  objetivo: string;
  objetivoOutro: string;
}

export const OBJETIVO_OUTROS = "OUTROS";
export const TAMANHO_MAXIMO_DO_OUTRO = 120;

export const QUALIFICACAO_VAZIA: Qualificacao = {
  tamanhoEquipe: "",
  volumeProcessos: "",
  objetivo: "",
  objetivoOutro: "",
};

export const PERGUNTAS_DE_QUALIFICACAO: ReadonlyArray<{
  campo: CampoDeQualificacao;
  titulo: string;
  opcoes: ReadonlyArray<{ valor: string; rotulo: string }>;
}> = [
  {
    campo: "tamanhoEquipe",
    titulo: "Quantas pessoas trabalham no escritório?",
    opcoes: [
      { valor: "SO_EU", rotulo: "Só eu" },
      { valor: "DE_2_A_5", rotulo: "2 a 5" },
      { valor: "DE_6_A_10", rotulo: "6 a 10" },
      { valor: "DE_11_A_15", rotulo: "11 a 15" },
      { valor: "MAIS_DE_15", rotulo: "Mais de 15" },
    ],
  },
  {
    campo: "volumeProcessos",
    titulo: "Quantos processos ativos vocês têm?",
    opcoes: [
      { valor: "ATE_50", rotulo: "Até 50" },
      { valor: "DE_50_A_200", rotulo: "50 a 200" },
      { valor: "DE_200_A_1000", rotulo: "200 a 1.000" },
      { valor: "MAIS_DE_1000", rotulo: "Mais de 1.000" },
    ],
  },
  {
    campo: "objetivo",
    titulo: "O que você mais quer resolver?",
    opcoes: [
      { valor: "PETICOES_IA", rotulo: "Petições com IA" },
      { valor: "PRAZOS", rotulo: "Controle de prazos" },
      { valor: "CLIENTES", rotulo: "Gestão de clientes" },
      { valor: "FINANCEIRO", rotulo: "Financeiro" },
      { valor: "OUTROS", rotulo: "Outros" },
    ],
  },
];

/** As três respondidas e, em "Outros", com o texto. */
export const qualificacaoCompleta = (q: Qualificacao): boolean =>
  Boolean(q.tamanhoEquipe && q.volumeProcessos && q.objetivo) &&
  (q.objetivo !== OBJETIVO_OUTROS || q.objetivoOutro.trim().length > 0);
