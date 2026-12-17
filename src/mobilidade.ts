// Urban Mobility Guide core: compare transport modes for one trip by
// door-to-door time (wait + ride), out-of-pocket cost and CO2 emissions.
// All parameters are supplied by you (demo values are illustrative).

export interface Mode {
  name: string;
  speed_kmh: number;     // average door-to-door riding speed
  cost_per_km: number;   // currency units per km
  fixed_cost: number;    // fare / unlock fee
  co2_g_per_km: number;  // grams CO2 per passenger-km (estimate)
  wait_min: number;      // waiting / access time
}

export interface TripInput {
  distance_km: number;
  modes: Mode[];
}

export interface ModeResult {
  name: string;
  time_min: number;
  cost: number;
  co2_g: number;
  score: number; // 0..100, higher is better for the chosen priority
}

export type Priority = "balanced" | "fastest" | "cheapest" | "greenest";

export interface CompareResult {
  distance_km: number;
  priority: Priority;
  modes: ModeResult[]; // sorted by score, best first
  fastest: string;
  cheapest: string;
  greenest: string;
  recommended: string;
}

const WEIGHTS: Record<Priority, { time: number; cost: number; co2: number }> = {
  balanced: { time: 0.4, cost: 0.3, co2: 0.3 },
  fastest: { time: 1, cost: 0, co2: 0 },
  cheapest: { time: 0, cost: 1, co2: 0 },
  greenest: { time: 0, cost: 0, co2: 1 },
};

function round2(x: number): number {
  return Math.round(x * 100) / 100;
}

export function validate(input: TripInput): void {
  if (!input || !(input.distance_km > 0) || input.distance_km > 500) {
    throw new Error("distance_km must be in (0, 500]");
  }
  if (!Array.isArray(input.modes) || input.modes.length === 0) {
    throw new Error("modes must not be empty");
  }
  for (const m of input.modes) {
    if (!m.name) throw new Error("mode name must not be empty");
    if (!(m.speed_kmh > 0)) throw new Error(`${m.name}: speed_kmh must be > 0`);
    if (m.cost_per_km < 0 || m.fixed_cost < 0 || m.co2_g_per_km < 0 || m.wait_min < 0) {
      throw new Error(`${m.name}: cost/co2/wait must be >= 0`);
    }
  }
}

export function compare(input: TripInput, priority: Priority = "balanced"): CompareResult {
  validate(input);
  if (!WEIGHTS[priority]) throw new Error(`unknown priority: ${priority}`);
  const d = input.distance_km;
  const raw = input.modes.map((m) => ({
    name: m.name,
    time_min: round2(m.wait_min + (d / m.speed_kmh) * 60),
    cost: round2(m.fixed_cost + m.cost_per_km * d),
    co2_g: round2(m.co2_g_per_km * d),
  }));
  // Min-max normalize each criterion: best = 1, worst = 0.
  const norm = (vals: number[]) => {
    const min = Math.min(...vals);
    const max = Math.max(...vals);
    return vals.map((v) => (max === min ? 1 : (max - v) / (max - min)));
  };
  const nt = norm(raw.map((r) => r.time_min));
  const nc = norm(raw.map((r) => r.cost));
  const ne = norm(raw.map((r) => r.co2_g));
  const w = WEIGHTS[priority];
  const modes: ModeResult[] = raw.map((r, i) => ({
    ...r,
    score: round2(100 * (w.time * nt[i] + w.cost * nc[i] + w.co2 * ne[i])),
  }));
  modes.sort((a, b) => b.score - a.score || a.time_min - b.time_min);
  const by = (key: "time_min" | "cost" | "co2_g") =>
    [...raw].sort((a, b) => a[key] - b[key])[0].name;
  return {
    distance_km: d,
    priority,
    modes,
    fastest: by("time_min"),
    cheapest: by("cost"),
    greenest: by("co2_g"),
    recommended: modes[0].name,
  };
}

export function demoInput(): TripInput {
  return {
    distance_km: 8,
    modes: [
      { name: "Walk", speed_kmh: 5, cost_per_km: 0, fixed_cost: 0, co2_g_per_km: 0, wait_min: 0 },
      { name: "Bike", speed_kmh: 16, cost_per_km: 0.05, fixed_cost: 0, co2_g_per_km: 0, wait_min: 1 },
      { name: "Bus", speed_kmh: 17, cost_per_km: 0, fixed_cost: 4.4, co2_g_per_km: 68, wait_min: 6 },
      { name: "Metro", speed_kmh: 32, cost_per_km: 0, fixed_cost: 5.2, co2_g_per_km: 28, wait_min: 4 },
      { name: "Car", speed_kmh: 26, cost_per_km: 1.9, fixed_cost: 0, co2_g_per_km: 192, wait_min: 2 },
      { name: "Ride-hail", speed_kmh: 28, cost_per_km: 3.2, fixed_cost: 2, co2_g_per_km: 210, wait_min: 5 },
    ],
  };
}

export function report(r: CompareResult): string {
  const lines = [
    `Urban Mobility Guide — ${r.distance_km} km trip (priority: ${r.priority})`,
    `Recommended: ${r.recommended} · fastest: ${r.fastest} · cheapest: ${r.cheapest} · greenest: ${r.greenest}`,
    "",
    `${"Mode".padEnd(12)} ${"Time".padStart(9)} ${"Cost".padStart(9)} ${"CO2".padStart(10)} ${"Score".padStart(7)}`,
  ];
  for (const m of r.modes) {
    lines.push(
      `${m.name.padEnd(12)} ${`${m.time_min.toFixed(0)} min`.padStart(9)} ${m.cost.toFixed(2).padStart(9)} ${`${m.co2_g.toFixed(0)} g`.padStart(10)} ${m.score.toFixed(0).padStart(7)}`,
    );
  }
  lines.push("", "Note: illustrative speeds, fares and emission factors — adjust to your city.");
  return lines.join("\n");
}
