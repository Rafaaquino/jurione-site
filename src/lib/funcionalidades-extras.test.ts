import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { mesclarExtras, type FuncionalidadeExtraPublica } from "./funcionalidades-extras.ts";

const FIXOS = [
  { title: "Core", features: [{ label: "Gestão de processos", status: "included" }] },
  { title: "Apps disponíveis", features: [{ label: "Calendário", status: "included" }] },
  { title: "IA", features: [{ label: "IA para petições", status: "limited" }] },
];

function extra(parcial: Partial<FuncionalidadeExtraPublica>): FuncionalidadeExtraPublica {
  return { chave: "x", nome: "X", grupo: "OUTROS", ordem: 0, incluido: true, ...parcial };
}

describe("mesclarExtras", () => {
  it("sem extras devolve os grupos fixos intactos (e sem compartilhar a lista)", () => {
    for (const vazio of [undefined, null, []]) {
      const r = mesclarExtras(FIXOS, vazio);
      assert.deepEqual(r, FIXOS);
      assert.notEqual(r[0], FIXOS[0]);
    }
  });

  it("coloca a extra no bloco do seu grupo, depois dos itens fixos", () => {
    const r = mesclarExtras(FIXOS, [extra({ chave: "esc", nome: "Integração Escavador", grupo: "APPS" })]);
    const apps = r.find((g) => g.title === "Apps disponíveis");
    assert.deepEqual(
      apps?.features.map((f) => f.label),
      ["Calendário", "Integração Escavador"]
    );
  });

  it("incluido=false vira unavailable (aparece riscado no site)", () => {
    const r = mesclarExtras(FIXOS, [
      extra({ nome: "Com", grupo: "IA", incluido: true }),
      extra({ chave: "y", nome: "Sem", grupo: "IA", incluido: false, ordem: 1 }),
    ]);
    const ia = r.find((g) => g.title === "IA");
    assert.deepEqual(ia?.features.slice(1), [
      { label: "Com", status: "included" },
      { label: "Sem", status: "unavailable" },
    ]);
  });

  it("'Outros' só vira um bloco novo quando há extras nesse grupo", () => {
    assert.equal(mesclarExtras(FIXOS, [extra({ grupo: "APPS" })]).some((g) => g.title === "Outros"), false);

    const r = mesclarExtras(FIXOS, [extra({ nome: "Suporte 24h", grupo: "OUTROS" })]);
    assert.equal(r.length, 4);
    assert.deepEqual(r[3], { title: "Outros", features: [{ label: "Suporte 24h", status: "included" }] });
  });

  it("ordena por ordem e depois por nome", () => {
    const r = mesclarExtras(FIXOS, [
      extra({ chave: "c", nome: "Zeta", ordem: 1 }),
      extra({ chave: "a", nome: "Beta", ordem: 0 }),
      extra({ chave: "b", nome: "Alfa", ordem: 0 }),
    ]);
    assert.deepEqual(
      r[3].features.map((f) => f.label),
      ["Alfa", "Beta", "Zeta"]
    );
  });

  it("não altera os grupos recebidos", () => {
    const copia = structuredClone(FIXOS);
    mesclarExtras(FIXOS, [extra({ grupo: "CORE" })]);
    assert.deepEqual(FIXOS, copia);
  });
});
