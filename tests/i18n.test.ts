import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { I18N, PAGINA } from "../src/pagina.ts";

test("i18n dictionaries have identical keys in EN/PT/ES", () => {
  const en = Object.keys(I18N.en).sort();
  assert.deepEqual(Object.keys(I18N.pt).sort(), en);
  assert.deepEqual(Object.keys(I18N.es).sort(), en);
  assert.ok(en.length >= 15);
  for (const lang of ["en", "pt", "es"] as const) {
    for (const v of Object.values(I18N[lang])) assert.ok(String(v).length > 0);
  }
});

test("page has language selector and saved preference, EN default", () => {
  for (const frag of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"', "localStorage", "ara1061-lang", '|| "en"']) {
    assert.ok(PAGINA.includes(frag), `page missing ${frag}`);
  }
});

test("READMEs exist and cross-link", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const text = readFileSync(new URL(`../${f}`, import.meta.url), "utf-8");
    assert.ok(text.includes("README.pt-BR.md") && text.includes("README.es.md"), f);
    assert.ok(text.includes("assets/demo.gif"), f);
  }
});
