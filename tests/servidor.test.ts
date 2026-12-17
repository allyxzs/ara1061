import { test } from "node:test";
import assert from "node:assert/strict";
import { criarServidor } from "../src/servidor.ts";
import { demoInput } from "../src/mobilidade.ts";

async function withServer(fn: (base: string) => Promise<void>): Promise<void> {
  const server = criarServidor();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address() as { port: number };
  try {
    await fn(`http://127.0.0.1:${addr.port}`);
  } finally {
    server.close();
  }
}

test("health, demo and compare endpoints", async () => {
  await withServer(async (base) => {
    const health = await (await fetch(`${base}/api/health`)).json();
    assert.deepEqual(health, { ok: true, agente: "ara1061", porta: 10610 });
    const demo = await (await fetch(`${base}/api/demo`)).json();
    assert.equal(demo.result.modes.length, 6);
    const res = await fetch(`${base}/api/compare`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...demoInput(), priority: "fastest" }),
    });
    assert.equal(res.status, 200);
    assert.equal((await res.json()).recommended, "Metro");
    const bad = await fetch(`${base}/api/compare`, { method: "POST", body: "{nope" });
    assert.equal(bad.status, 400);
    const page = await (await fetch(`${base}/`)).text();
    assert.ok(page.includes("Urban Mobility Guide"));
  });
});
