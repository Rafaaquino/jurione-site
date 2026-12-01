/**
 * Versão vigente dos documentos legais (Termos de Uso, Política de Privacidade e página LGPD), no formato AAAA-MM-DD.
 *
 * REGRA: toda mudança de conteúdo muda esta data E `TERMS_OF_USE_VERSION` em `backend/src/config/legal.js`, no mesmo
 * commit. O backend grava a versão aceita no cadastro (`termos_versao`, `aceite_termos_versao`); se as duas divergirem,
 * a prova de aceite aponta para um texto que não é o publicado.
 */
export const LEGAL_VERSION = "2026-11-22";

const MONTHS = [
  "janeiro", "fevereiro", "março", "abril", "maio", "junho",
  "julho", "agosto", "setembro", "outubro", "novembro", "dezembro",
];

/** "2026-11-22" → "22 de novembro de 2026". Derivada da versão, para as duas nunca divergirem. */
export function formatLegalDate(version: string): string {
  const [year, month, day] = version.split("-").map(Number);
  return `${day} de ${MONTHS[month - 1]} de ${year}`;
}

export const LEGAL_UPDATED = formatLegalDate(LEGAL_VERSION);

export interface Subprocessor {
  name: string;
  purpose: string;
  data: string;
}

/**
 * Terceiros que recebem dados pessoais para operar a plataforma. Mantenha em sincronia com o produto: incluir
 * integração nova aqui é parte de entregá-la. Usada na Política de Privacidade e referenciada nos Termos (Adendo).
 */
export const SUBPROCESSORS: readonly Subprocessor[] = [
  {
    name: "Provedores de infraestrutura em nuvem (como Render, Amazon Web Services e DigitalOcean)",
    purpose: "Hospedagem da API, do banco de dados e do cache, e armazenamento de arquivos enviados pelos usuários.",
    data: "Todos os dados tratados pela plataforma, em ambiente hospedado.",
  },
  {
    name: "GitHub (GitHub Pages)",
    purpose: "Hospedagem do site institucional jurione.com.br.",
    data: "Endereço IP e dados técnicos de navegação de quem acessa o site.",
  },
  {
    name: "Stripe",
    purpose: "Processamento de pagamentos e gestão de assinaturas.",
    data: "Dados de cobrança e de pagamento. Os dados do cartão são tratados diretamente pela Stripe; a WA Coders não os armazena.",
  },
  {
    name: "Resend",
    purpose: "Envio de e-mails transacionais (códigos de acesso, avisos, convites, cobrança).",
    data: "Endereço de e-mail do destinatário e o conteúdo da mensagem.",
  },
  {
    name: "OpenAI, Anthropic e Google (Gemini)",
    purpose: "Funcionalidades de inteligência artificial (geração e análise de documentos, assistente jurídico).",
    data: "Textos e documentos enviados pelo usuário em cada solicitação de IA, e os resultados devolvidos.",
  },
  {
    name: "Escavador",
    purpose: "Importação e monitoramento de processos judiciais.",
    data: "Números de processo (padrão CNJ), número de inscrição na OAB e movimentações dos processos consultados.",
  },
  {
    name: "Google (Google Calendar)",
    purpose: "Sincronização opcional da agenda, mediante autorização do usuário.",
    data: "Título, descrição, data e horário dos eventos da agenda e e-mail da conta Google conectada.",
  },
  {
    name: "LogRocket",
    purpose: "Gravação de sessão e diagnóstico de problemas de uso no aplicativo do advogado (ver Seção 7).",
    data: "Interações, telas e requisições da sessão, com campos de digitação e credenciais mascarados.",
  },
  {
    name: "Sentry",
    purpose: "Monitoramento de erros e de segurança da plataforma.",
    data: "Dados técnicos do erro, endereço IP e e-mail do usuário autenticado.",
  },
  {
    name: "Google (Analytics, Ads e Tag Manager)",
    purpose: "Estatísticas de acesso e medição de campanhas no site institucional, somente se você autorizar.",
    data: "Identificadores de navegador, páginas visitadas e dados técnicos, conforme as categorias de cookies autorizadas.",
  },
];

export interface RetentionRule {
  data: string;
  period: string;
}

/** Prazos de retenção praticados. Os do portal vêm de `PORTAL_RETENCAO_*` no backend (valores padrão). */
export const RETENTION: readonly RetentionRule[] = [
  { data: "Dados da conta e do conteúdo do Contratante", period: "Enquanto o contrato estiver vigente." },
  {
    data: "Dados após o encerramento ou a solicitação de exclusão da conta",
    period:
      "Período de 30 dias para exportação e arrependimento; depois, eliminação ou anonimização, ressalvadas as hipóteses de guarda por obrigação legal.",
  },
  { data: "Dados fiscais e de cobrança", period: "Pelo prazo exigido pela legislação tributária e contábil (em regra, 5 anos)." },
  {
    data: "Registros de acesso à aplicação",
    period: "No mínimo 6 meses, conforme o art. 15 do Marco Civil da Internet (Lei nº 12.965/2014).",
  },
  { data: "Portal do Cliente: códigos de login", period: "Apagados 1 dia depois de expirados." },
  { data: "Portal do Cliente: sessões", period: "Apagadas 90 dias depois do fim da sessão." },
  { data: "Portal do Cliente: registro de acessos", period: "365 dias." },
  {
    data: "Mensagens enviadas pelo formulário de contato",
    period: "Pelo tempo necessário ao atendimento e ao relacionamento comercial.",
  },
  { data: "Preferência de cookies", period: "12 meses; depois, pedimos uma nova escolha." },
];
