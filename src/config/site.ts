/**
 * Identificação do fornecedor (Decreto nº 7.962/2013, art. 2º, I e II; LGPD, art. 9º).
 * Fonte: cadastro do CNPJ (consulta pública em 22/11/2026) e site institucional wacoders.com.
 * O cadastro do CNPJ não traz o logradouro da sede; o endereço de atendimento é o publicado em wacoders.com.
 */
export const COMPANY = {
  /** Marca sob a qual a empresa atua e responde pelo produto JuriOne. */
  brand: "WA Coders",
  product: "JuriOne",
  /** Nome empresarial no CNPJ (empresário individual; o cadastro acrescenta parte mascarada do CPF ao nome). */
  legalName: "Rafael Elias Rodrigues de Aquino",
  legalForm: "empresário individual",
  tradeName: "Web Aquino",
  cnpj: "30.387.751/0001-73",
  /** Sede cadastral (município, UF e CEP constantes do CNPJ). */
  seat: "Embu das Artes/SP, CEP 06823-190",
  /** Endereço de atendimento informado no site institucional. */
  serviceAddress: "Av. Chucri Zaidan, 1550, São Paulo/SP",
  /** Comarca da sede cadastral, usada como foro de eleição nos Termos de Uso. */
  venue: "Embu das Artes/SP",
  website: "https://wacoders.com",
} as const;

/** Canal único de privacidade, encarregado e assuntos jurídicos, enquanto não houver canais separados. */
const DEFAULT_LEGAL_EMAIL = "contact@wacoders.com";

const fromEnv = (value: unknown): string | undefined =>
  typeof value === "string" && value.trim() !== "" ? value.trim() : undefined;

export const SITE_CONTACT = {
  contactEmail: fromEnv(import.meta.env.VITE_CONTACT_EMAIL),
  // Os canais legais têm valor padrão: os documentos legais nunca podem ficar sem um canal concreto.
  privacyEmail: fromEnv(import.meta.env.VITE_PRIVACY_EMAIL) ?? DEFAULT_LEGAL_EMAIL,
  legalEmail: fromEnv(import.meta.env.VITE_LEGAL_EMAIL) ?? DEFAULT_LEGAL_EMAIL,
  dpoEmail: fromEnv(import.meta.env.VITE_DPO_EMAIL) ?? DEFAULT_LEGAL_EMAIL,
  phone: fromEnv(import.meta.env.VITE_CONTACT_PHONE),
  location: fromEnv(import.meta.env.VITE_COMPANY_LOCATION),
};
