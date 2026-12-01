import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  CONSENT_MAX_AGE_DAYS,
  CONSENT_STORAGE_KEY,
  CONSENT_VERSION,
  cookieDomainCandidates,
  cookiesToDelete,
  hasAnyConsent,
  parseConsent,
  readConsent,
  saveConsent,
  toGoogleConsent,
  type StorageLike,
} from "./consent.ts";

const NOW = new Date("2026-11-22T12:00:00.000Z");
const DAY_MS = 24 * 60 * 60 * 1000;

const valid = (over: Record<string, unknown> = {}) =>
  JSON.stringify({ version: CONSENT_VERSION, analytics: true, marketing: false, decidedAt: "2026-11-01T10:00:00.000Z", ...over });

function memoryStorage(initial: Record<string, string> = {}): StorageLike & { data: Map<string, string> } {
  const data = new Map(Object.entries(initial));
  return {
    data,
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => void data.set(key, value),
    removeItem: (key) => void data.delete(key),
  };
}

describe("parseConsent", () => {
  it("aceita uma escolha válida", () => {
    assert.deepEqual(parseConsent(valid(), NOW), {
      version: CONSENT_VERSION,
      analytics: true,
      marketing: false,
      decidedAt: "2026-11-01T10:00:00.000Z",
    });
  });

  it("sem valor, JSON inválido ou formato errado: volta a perguntar", () => {
    for (const ruim of [null, undefined, "", "{lixo", "null", "42", '"texto"', "[]"]) {
      assert.equal(parseConsent(ruim as string | null | undefined, NOW), null);
    }
  });

  it("outra versão, campos que não são booleanos ou data inválida: volta a perguntar", () => {
    assert.equal(parseConsent(valid({ version: 99 }), NOW), null);
    assert.equal(parseConsent(valid({ analytics: "true" }), NOW), null);
    assert.equal(parseConsent(valid({ marketing: 1 }), NOW), null);
    assert.equal(parseConsent(valid({ decidedAt: "ontem" }), NOW), null);
    assert.equal(parseConsent(valid({ decidedAt: 123 }), NOW), null);
  });

  it("vale por 12 meses; depois volta a perguntar", () => {
    const exatamente = new Date(NOW.getTime() - CONSENT_MAX_AGE_DAYS * DAY_MS).toISOString();
    const vencida = new Date(NOW.getTime() - (CONSENT_MAX_AGE_DAYS * DAY_MS + 1)).toISOString();
    assert.notEqual(parseConsent(valid({ decidedAt: exatamente }), NOW), null);
    assert.equal(parseConsent(valid({ decidedAt: vencida }), NOW), null);
  });

  it("data no futuro (relógio errado ou valor adulterado) não vale", () => {
    assert.equal(parseConsent(valid({ decidedAt: "2027-01-01T00:00:00.000Z" }), NOW), null);
  });
});

describe("readConsent e saveConsent", () => {
  it("grava e lê de volta, com data e versão", () => {
    const storage = memoryStorage();
    const saved = saveConsent(storage, { analytics: true, marketing: true }, NOW);
    assert.equal(saved.decidedAt, NOW.toISOString());
    assert.deepEqual(readConsent(storage, NOW), saved);
    assert.ok(storage.data.has(CONSENT_STORAGE_KEY));
  });

  it("só grava true quando o valor é exatamente true", () => {
    const saved = saveConsent(memoryStorage(), { analytics: "sim" as unknown as boolean, marketing: 1 as unknown as boolean }, NOW);
    assert.equal(saved.analytics, false);
    assert.equal(saved.marketing, false);
  });

  it("armazenamento ausente ou com erro nunca lança: sem escolha na leitura, escolha só nesta visita na gravação", () => {
    const quebrado: StorageLike = {
      getItem: () => {
        throw new Error("bloqueado");
      },
      setItem: () => {
        throw new Error("bloqueado");
      },
      removeItem: () => undefined,
    };
    assert.equal(readConsent(quebrado, NOW), null);
    assert.equal(readConsent(null, NOW), null);
    const saved = saveConsent(quebrado, { analytics: true, marketing: false }, NOW);
    assert.equal(saved.analytics, true);
    assert.doesNotThrow(() => saveConsent(null, { analytics: false, marketing: false }, NOW));
  });

  it("hasAnyConsent: só carrega script se alguma categoria foi autorizada", () => {
    assert.equal(hasAnyConsent({ analytics: false, marketing: false }), false);
    assert.equal(hasAnyConsent({ analytics: true, marketing: false }), true);
    assert.equal(hasAnyConsent({ analytics: false, marketing: true }), true);
  });
});

describe("toGoogleConsent (Consent Mode v2)", () => {
  it("estatística libera só o armazenamento de analytics", () => {
    assert.deepEqual(toGoogleConsent({ analytics: true, marketing: false }), {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
  });

  it("publicidade libera só os três sinais de anúncios", () => {
    assert.deepEqual(toGoogleConsent({ analytics: false, marketing: true }), {
      analytics_storage: "denied",
      ad_storage: "granted",
      ad_user_data: "granted",
      ad_personalization: "granted",
    });
  });

  it("recusar tudo nega tudo", () => {
    const negado = toGoogleConsent({ analytics: false, marketing: false });
    assert.ok(Object.values(negado).every((valor) => valor === "denied"));
  });
});

describe("cookieDomainCandidates", () => {
  it("inclui o host e cada domínio pai (o Google grava o _ga no domínio pai)", () => {
    assert.deepEqual(cookieDomainCandidates("www.jurione.com.br"), ["www.jurione.com.br", ".www.jurione.com.br", ".jurione.com.br", ".com.br"]);
    assert.deepEqual(cookieDomainCandidates("jurione.com.br"), ["jurione.com.br", ".jurione.com.br", ".com.br"]);
  });

  it("localhost, IP e vazio não geram domínios pai", () => {
    assert.deepEqual(cookieDomainCandidates("localhost"), ["localhost"]);
    assert.deepEqual(cookieDomainCandidates("192.168.0.182"), ["192.168.0.182"]);
    assert.deepEqual(cookieDomainCandidates(""), []);
    assert.deepEqual(cookieDomainCandidates(undefined as unknown as string), []);
  });
});

describe("cookiesToDelete", () => {
  const nomes = ["_ga", "_ga_ABC123", "_gid", "_gat_gtag_UA_1", "_gcl_au", "_gcl_aw", "IDE", "test_cookie", "jurione_cookie_consent", "sessao"];

  it("recusar estatística apaga só os cookies de analytics", () => {
    assert.deepEqual(cookiesToDelete(nomes, { analytics: false, marketing: true }), ["_ga", "_ga_ABC123", "_gid", "_gat_gtag_UA_1"]);
  });

  it("recusar publicidade apaga só os cookies de anúncios", () => {
    assert.deepEqual(cookiesToDelete(nomes, { analytics: true, marketing: false }), ["_gcl_au", "_gcl_aw", "IDE", "test_cookie"]);
  });

  it("autorizar tudo não apaga nada", () => {
    assert.deepEqual(cookiesToDelete(nomes, { analytics: true, marketing: true }), []);
  });

  it("nunca apaga a própria preferência nem cookies que não são do Google", () => {
    const apagados = cookiesToDelete(nomes, { analytics: false, marketing: false });
    assert.ok(!apagados.includes("jurione_cookie_consent"));
    assert.ok(!apagados.includes("sessao"));
    assert.equal(apagados.length, 8);
  });
});
