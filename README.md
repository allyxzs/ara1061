# ARA 1061 — Urban Mobility Guide

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="72" alt="ARA 1061 logo">

**Walk, bike, bus, metro, car or ride-hail? Compare your trip by time, cost and emissions — locally, in three languages.**

Trilingual interface: English by default, with PT/ES selector (preference saved in your browser).

## What it does

- Compares transport modes for a trip you describe: distance plus each mode's speed, fare/cost per km, waiting time and CO₂ per passenger-km.
- Ranks modes by a transparent 0–100 score for your priority — balanced, fastest, cheapest or greenest — and names the winner of each criterion.
- Violet planner dashboard: distance slider + priority pills, live re-ranking.
- TypeScript on Node 22+ type stripping, zero dependencies; everything runs on 127.0.0.1:10610.

## Demo (deterministic, offline)

```console
$ ./bin/ara1061 demo
Urban Mobility Guide — 8 km trip (priority: balanced)
Recommended: Bike · fastest: Metro · cheapest: Walk · greenest: Walk

Mode              Time      Cost        CO2   Score
Bike            31 min      0.40        0 g      93
Metro           19 min      5.20      224 g      90
Bus             34 min      4.40      544 g      78
Walk            96 min      0.00        0 g      60
Car             20 min     15.20     1536 g      55
Ride-hail       22 min     27.60     1680 g      38

Note: illustrative speeds, fares and emission factors — adjust to your city.
```

Example input: [`exemplo/trajeto.json`](exemplo/trajeto.json) — `./bin/ara1061 compare exemplo/trajeto.json`

## Screenshot

![print](assets/print.png)

## Chart

![grafico](assets/grafico.svg)

## Run it

```console
./bin/ara1061 demo
./bin/ara1061 compare exemplo/trajeto.json --priority greenest
./bin/ara1061 serve
```

Then open <http://127.0.0.1:10610>.

## JSON API

- `GET /api/health` → `{"ok":true,"agente":"ara1061","porta":10610}`
- `GET /api/demo` → demo input + result
- `POST /api/compare` with `{distance_km, modes, priority}` (see `exemplo/trajeto.json`) → ranked modes + winners

## Tests

```console
make check   # node --test + deterministic chart diff + demo + example
```

## Privacy

Local and private by design: the server binds only to 127.0.0.1, there is no cloud, no account, no telemetry and no external request. Your trips never leave this machine.

## Honest limits

Averages hide a lot: no live traffic, schedules, transfers, safety, weather, accessibility or surge pricing. Emission factors are per passenger-km estimates that vary with occupancy and energy mix — calibrate speeds, fares and factors to your city.

> Planning aid only — it does not replace official transit information, fares or safety guidance.

## License

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
