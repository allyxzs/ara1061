import { test } from "node:test";
import assert from "node:assert/strict";
import { compare, demoInput } from "../src/mobilidade.ts";
import { graficoSvg } from "../src/grafico.ts";

test("demo trip: metro fastest, walk cheapest and greenest", () => {
  const r = compare(demoInput());
  assert.equal(r.fastest, "Metro");
  assert.equal(r.cheapest, "Walk");
  assert.equal(r.greenest, "Walk");
  assert.equal(r.modes.length, 6);
  const metro = r.modes.find((m) => m.name === "Metro")!;
  assert.equal(metro.time_min, 19); // 4 wait + 8/32*60
  assert.equal(metro.cost, 5.2);
  assert.equal(metro.co2_g, 224);
});

test("priority changes the recommendation", () => {
  assert.equal(compare(demoInput(), "fastest").recommended, "Metro");
  assert.equal(compare(demoInput(), "cheapest").recommended, "Walk");
  assert.equal(compare(demoInput(), "greenest").recommended, "Bike"); // 0 g tie with Walk, broken by time
  const balanced = compare(demoInput(), "balanced");
  assert.ok(["Bike", "Metro"].includes(balanced.recommended), balanced.recommended);
});

test("scores are sorted and bounded", () => {
  const r = compare(demoInput());
  for (let i = 1; i < r.modes.length; i++) {
    assert.ok(r.modes[i - 1].score >= r.modes[i].score);
  }
  for (const m of r.modes) assert.ok(m.score >= 0 && m.score <= 100);
});

test("longer trip favors faster modes", () => {
  const input = demoInput();
  input.distance_km = 30;
  const r = compare(input, "balanced");
  const walk = r.modes.find((m) => m.name === "Walk")!;
  assert.equal(walk.time_min, 360);
  assert.notEqual(r.recommended, "Walk");
});

test("validation rejects bad input", () => {
  assert.throws(() => compare({ distance_km: 0, modes: demoInput().modes }));
  assert.throws(() => compare({ distance_km: 5, modes: [] }));
  const bad = demoInput();
  bad.modes[0].speed_kmh = 0;
  assert.throws(() => compare(bad));
});

test("grafico is deterministic SVG with violet accent", () => {
  assert.equal(graficoSvg(), graficoSvg());
  assert.ok(graficoSvg().startsWith("<svg") && graficoSvg().includes("#8b7bff"));
});
