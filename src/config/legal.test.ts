import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { LEGAL_UPDATED, LEGAL_VERSION, RETENTION, SUBPROCESSORS, formatLegalDate } from "./legal.ts";

describe("versão e data dos documentos legais", () => {
  it("a data por extenso sai da versão (as duas nunca divergem)", () => {
    assert.match(LEGAL_VERSION, /^\d{4}-\d{2}-\d{2}$/);
    assert.equal(LEGAL_UPDATED, formatLegalDate(LEGAL_VERSION));
  });

  it("formata meses e dias sem zero à esquerda", () => {
    assert.equal(formatLegalDate("2026-11-22"), "22 de novembro de 2026");
    assert.equal(formatLegalDate("2027-03-05"), "5 de março de 2027");
    assert.equal(formatLegalDate("2026-01-31"), "31 de janeiro de 2026");
  });
});

describe("terceiros declarados na Política de Privacidade", () => {
  const nomes = SUBPROCESSORS.map((s) => s.name).join(" | ");

  it("todo item tem nome, finalidade e dados", () => {
    assert.ok(SUBPROCESSORS.length > 0);
    for (const item of SUBPROCESSORS) {
      assert.ok(item.name && item.purpose && item.data, `item incompleto: ${item.name}`);
    }
  });

  it("não perde os terceiros que recebem dados no produto (regressão de transparência)", () => {
    for (const obrigatorio of ["LogRocket", "Sentry", "Escavador", "OpenAI", "Anthropic", "Google", "Stripe", "Resend"]) {
      assert.ok(nomes.includes(obrigatorio), `${obrigatorio} deve constar na lista de terceiros`);
    }
  });
});

describe("prazos de retenção", () => {
  it("todo prazo descreve o dado e o período", () => {
    assert.ok(RETENTION.length > 0);
    for (const regra of RETENTION) assert.ok(regra.data && regra.period);
  });

  it("os prazos do portal coincidem com os do backend (1 dia, 90 dias, 365 dias)", () => {
    const texto = RETENTION.map((r) => `${r.data}: ${r.period}`).join("\n");
    assert.match(texto, /códigos de login: Apagados 1 dia/);
    assert.match(texto, /sessões: Apagadas 90 dias/);
    assert.match(texto, /registro de acessos: 365 dias/);
  });
});
