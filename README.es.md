# ARA 1061 — Guía de Movilidad Urbana

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="72" alt="ARA 1061 logo">

**¿A pie, bici, bus, metro, coche o app? Compara tu trayecto por tiempo, costo y emisiones — localmente, en tres idiomas.**

Interfaz trilingüe: inglés por defecto, con selector PT/ES (preferencia guardada en el navegador).

## Qué hace

- Compara modos de transporte para un trayecto que describes: distancia más velocidad, tarifa/costo por km, espera y CO₂ por pasajero-km de cada modo.
- Ordena los modos con una nota transparente 0–100 según tu prioridad — equilibrado, más rápido, más barato o más verde — y nombra al ganador de cada criterio.
- Panel violeta de planificador: control de distancia + píldoras de prioridad, reordenando en vivo.
- TypeScript con type stripping de Node 22+, cero dependencias; todo corre en 127.0.0.1:10610.

## Demo (determinista, sin conexión)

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

Ejemplo de entrada: [`exemplo/trajeto.json`](exemplo/trajeto.json) — `./bin/ara1061 compare exemplo/trajeto.json`

## Captura de la interfaz

![print](assets/print.png)

## Gráfico

![grafico](assets/grafico.svg)

## Cómo ejecutarlo

```console
./bin/ara1061 demo
./bin/ara1061 compare exemplo/trajeto.json --priority greenest
./bin/ara1061 serve
```

Then open <http://127.0.0.1:10610>.

## API JSON

- `GET /api/health` → `{"ok":true,"agente":"ara1061","porta":10610}`
- `GET /api/demo` → entrada demo + resultado
- `POST /api/compare` con `{distance_km, modes, priority}` (ver `exemplo/trajeto.json`) → modos ordenados + ganadores

## Pruebas

```console
make check   # node --test + diff del gráfico determinista + demo + ejemplo
```

## Privacidad

Local y privado por diseño: el servidor escucha solo en 127.0.0.1, sin nube, sin cuenta, sin telemetría y sin peticiones externas. Tus trayectos nunca salen de esta máquina.

## Límites honestos

Los promedios ocultan mucho: sin tráfico en vivo, horarios, transbordos, seguridad, clima, accesibilidad o precio dinámico. Los factores de emisión son estimaciones por pasajero-km que varían con ocupación y matriz energética — calibra velocidades, tarifas y factores para tu ciudad.

> Solo apoyo a la planificación — no reemplaza información, tarifas ni orientación oficial de transporte y seguridad.

## Licencia

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
