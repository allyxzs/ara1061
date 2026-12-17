# ARA 1061 — Guia de Mobilidade Urbana

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="72" alt="ARA 1061 logo">

**A pé, bike, ônibus, metrô, carro ou aplicativo? Compare seu trajeto por tempo, custo e emissões — localmente, em três idiomas.**

Interface trilíngue: inglês como padrão, com seletor PT/ES (preferência salva no navegador).

## O que faz

- Compara modos de transporte para um trajeto que você descreve: distância mais velocidade, tarifa/custo por km, espera e CO₂ por passageiro-km de cada modo.
- Ordena os modos por uma nota transparente 0–100 conforme sua prioridade — equilibrado, mais rápido, mais barato ou mais verde — e nomeia o vencedor de cada critério.
- Painel violeta de planejador: controle de distância + pílulas de prioridade, reordenando ao vivo.
- TypeScript com type stripping do Node 22+, zero dependências; tudo roda em 127.0.0.1:10610.

## Demo (determinística, offline)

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

Exemplo de entrada: [`exemplo/trajeto.json`](exemplo/trajeto.json) — `./bin/ara1061 compare exemplo/trajeto.json`

## Print da interface

![print](assets/print.png)

## Gráfico

![grafico](assets/grafico.svg)

## Como rodar

```console
./bin/ara1061 demo
./bin/ara1061 compare exemplo/trajeto.json --priority greenest
./bin/ara1061 serve
```

Then open <http://127.0.0.1:10610>.

## API JSON

- `GET /api/health` → `{"ok":true,"agente":"ara1061","porta":10610}`
- `GET /api/demo` → entrada demo + resultado
- `POST /api/compare` com `{distance_km, modes, priority}` (veja `exemplo/trajeto.json`) → modos ordenados + vencedores

## Testes

```console
make check   # node --test + diff do gráfico determinístico + demo + exemplo
```

## Privacidade

Local e privado por desenho: o servidor escuta só em 127.0.0.1, sem nuvem, sem conta, sem telemetria e sem requisições externas. Seus trajetos nunca saem desta máquina.

## Limites honestos

Médias escondem muito: sem tráfego ao vivo, horários, baldeações, segurança, clima, acessibilidade ou preço dinâmico. Os fatores de emissão são estimativas por passageiro-km que variam com ocupação e matriz energética — calibre velocidades, tarifas e fatores para a sua cidade.

> Apenas apoio ao planejamento — não substitui informações, tarifas ou orientações oficiais de transporte e segurança.

## Licença

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
