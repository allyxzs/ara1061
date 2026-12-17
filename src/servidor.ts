import { createServer } from "node:http";
import { compare, demoInput, type Priority, type TripInput } from "./mobilidade.ts";
import { PAGINA } from "./pagina.ts";

export const PORTA = 10610;

function json(res: import("node:http").ServerResponse, status: number, body: unknown): void {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(body));
}

export function criarServidor() {
  return createServer((req, res) => {
    const url = new URL(req.url || "/", "http://127.0.0.1");
    if (req.method === "GET" && url.pathname === "/") {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(PAGINA);
    } else if (req.method === "GET" && url.pathname === "/api/health") {
      json(res, 200, { ok: true, agente: "ara1061", porta: PORTA });
    } else if (req.method === "GET" && url.pathname === "/api/demo") {
      const input = demoInput();
      json(res, 200, { input, result: compare(input) });
    } else if (req.method === "POST" && url.pathname === "/api/compare") {
      let data = "";
      req.on("data", (chunk) => {
        data += chunk;
        if (data.length > 1_000_000) req.destroy();
      });
      req.on("end", () => {
        try {
          const body = JSON.parse(data) as TripInput & { priority?: Priority };
          json(res, 200, compare(body, body.priority || "balanced"));
        } catch (e) {
          json(res, 400, { error: e instanceof Error ? e.message : String(e) });
        }
      });
    } else {
      json(res, 404, { error: "not found" });
    }
  });
}

export function serve(): void {
  criarServidor().listen(PORTA, "127.0.0.1", () => {
    console.log(`ARA 1061 Urban Mobility Guide at http://127.0.0.1:${PORTA} (Ctrl+C to stop)`);
  });
}
