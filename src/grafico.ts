import { compare, demoInput } from "./mobilidade.ts";

// Deterministic SVG: door-to-door minutes per mode for the demo trip.
export function graficoSvg(): string {
  const r = compare(demoInput(), "balanced");
  const max = Math.max(...r.modes.map((m) => m.time_min), 1);
  const W = 880, rowH = 64, top = 96;
  const H = top + rowH * r.modes.length + 56;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" font-family="system-ui,sans-serif">\n`;
  s += `<rect width="${W}" height="${H}" fill="#070b12"/>\n`;
  s += `<text x="40" y="48" fill="#eef4f8" font-size="26" font-weight="700">Door-to-door time by mode — 8 km trip</text>\n`;
  s += `<text x="40" y="76" fill="#9db0bd" font-size="15">ARA 1061 Urban Mobility Guide · demo values</text>\n`;
  r.modes.forEach((m, i) => {
    const y = top + i * rowH;
    const bw = Math.round((m.time_min / max) * 520);
    s += `<text x="40" y="${y + 16}" fill="#eef4f8" font-size="16">${m.name}</text>\n`;
    s += `<rect x="40" y="${y + 26}" width="520" height="14" rx="7" fill="#ffffff" opacity="0.09"/>\n`;
    s += `<rect x="40" y="${y + 26}" width="${bw}" height="14" rx="7" fill="#8b7bff"/>\n`;
    s += `<text x="580" y="${y + 38}" fill="#8b7bff" font-size="16" font-weight="700">${m.time_min.toFixed(0)} min · score ${m.score.toFixed(0)}</text>\n`;
  });
  s += "</svg>\n";
  return s;
}
