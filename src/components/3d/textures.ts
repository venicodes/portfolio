import { CanvasTexture, SRGBColorSpace } from "three";

/**
 * Canvas-generated textures. Drawing text onto a canvas avoids pulling remote
 * font files at runtime (as Drei's <Text> does) and keeps the scene offline-safe.
 */

const CODE_LINES: { indent: number; tokens: [string, string][] }[] = [
  { indent: 0, tokens: [["#C4B5FD", "const "], ["#F8FAFC", "app "], ["#94A3B8", "= "], ["#22D3EE", "build"], ["#94A3B8", "({"]] },
  { indent: 1, tokens: [["#93C5FD", "backend"], ["#94A3B8", ": "], ["#FDE68A", "'PHP + MySQL'"], ["#94A3B8", ","]] },
  { indent: 1, tokens: [["#93C5FD", "frontend"], ["#94A3B8", ": "], ["#FDE68A", "'React + TS'"], ["#94A3B8", ","]] },
  { indent: 1, tokens: [["#93C5FD", "ai"], ["#94A3B8", ": "], ["#22D3EE", "rag"], ["#94A3B8", "("], ["#FDE68A", "'docs'"], ["#94A3B8", "),"]] },
  { indent: 0, tokens: [["#94A3B8", "});"]] },
  { indent: 0, tokens: [] },
  { indent: 0, tokens: [["#C4B5FD", "async function "], ["#22D3EE", "answer"], ["#94A3B8", "(q) {"]] },
  { indent: 1, tokens: [["#C4B5FD", "const "], ["#F8FAFC", "ctx "], ["#94A3B8", "= "], ["#C4B5FD", "await "], ["#22D3EE", "search"], ["#94A3B8", "(q);"]] },
  { indent: 1, tokens: [["#C4B5FD", "return "], ["#22D3EE", "llm"], ["#94A3B8", "({ q, ctx });"]] },
  { indent: 0, tokens: [["#94A3B8", "}"]] },
];

export function createCodeTexture(): CanvasTexture {
  const w = 1024;
  const h = 640;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;

  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, "#0B1022");
  bg.addColorStop(1, "#141B2E");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Window chrome
  ctx.fillStyle = "#101629";
  ctx.fillRect(0, 0, w, 56);
  ["#F87171", "#FBBF24", "#34D399"].forEach((c, i) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(36 + i * 30, 28, 9, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.fillStyle = "#94A3B8";
  ctx.font = "500 22px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.fillText("portfolio.ts", 150, 36);

  ctx.font = "500 30px ui-monospace, SFMono-Regular, Menlo, monospace";
  CODE_LINES.forEach((line, i) => {
    const y = 110 + i * 50;
    ctx.fillStyle = "#334155";
    ctx.fillText(String(i + 1).padStart(2, " "), 28, y);
    let x = 96 + line.indent * 40;
    for (const [color, text] of line.tokens) {
      ctx.fillStyle = color;
      ctx.fillText(text, x, y);
      x += ctx.measureText(text).width;
    }
  });

  // Caret
  ctx.fillStyle = "#22D3EE";
  ctx.fillRect(96, 110 + 10 * 50 - 26, 16, 32);

  const tex = new CanvasTexture(canvas);
  tex.colorSpace = SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function createLabelTexture(label: string, accent: string): CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const c = size / 2;

  const glow = ctx.createRadialGradient(c, c, 20, c, c, c);
  glow.addColorStop(0, `${accent}55`);
  glow.addColorStop(1, `${accent}00`);
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, size, size);

  ctx.beginPath();
  ctx.arc(c, c, 78, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(20, 27, 46, 0.92)";
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = accent;
  ctx.stroke();

  ctx.fillStyle = "#F8FAFC";
  const fontSize = label.length > 4 ? 40 : label.length > 2 ? 50 : 60;
  ctx.font = `700 ${fontSize}px ui-sans-serif, system-ui, -apple-system, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, c, c + 2);

  const tex = new CanvasTexture(canvas);
  tex.colorSpace = SRGBColorSpace;
  return tex;
}
