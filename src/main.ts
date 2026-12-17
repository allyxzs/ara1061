import { readFileSync, writeFileSync } from "node:fs";
import { compare, demoInput, report, type Priority, type TripInput } from "./mobilidade.ts";
import { graficoSvg } from "./grafico.ts";
import { serve } from "./servidor.ts";

const args = process.argv.slice(2);
const cmd = args[0];

function usage(): never {
  console.error(
    "ARA 1061 Urban Mobility Guide\nUsage:\n  ara1061 demo\n  ara1061 compare <trip.json> [--priority balanced|fastest|cheapest|greenest]\n  ara1061 grafico [path]\n  ara1061 serve\n  ara1061 --version",
  );
  process.exit(1);
}

try {
  if (cmd === "--version" || cmd === "version") {
    console.log("ara1061 1.0.0");
  } else if (cmd === "demo") {
    console.log(report(compare(demoInput())));
  } else if (cmd === "compare") {
    if (!args[1]) usage();
    const input = JSON.parse(readFileSync(args[1], "utf-8")) as TripInput;
    const pi = args.indexOf("--priority");
    const priority = (pi >= 0 ? args[pi + 1] : "balanced") as Priority;
    console.log(report(compare(input, priority)));
  } else if (cmd === "grafico") {
    const svg = graficoSvg();
    if (args[1]) {
      writeFileSync(args[1], svg);
      console.log(`wrote ${args[1]}`);
    } else {
      process.stdout.write(svg);
    }
  } else if (cmd === "serve") {
    serve();
  } else {
    usage();
  }
} catch (e) {
  console.error("error:", e instanceof Error ? e.message : String(e));
  process.exit(1);
}
