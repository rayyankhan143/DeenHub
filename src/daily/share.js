// Draws a ready-to-post picture (1080 x 1350, the Instagram portrait size)
// for an ayah or hadith, then shares it or saves it as a PNG.
import { BRAND } from "../brand.js";

function wrap(ctx, text, maxWidth) {
  const words = text.split(/\s+/).filter(Boolean);
  const lines = [];
  let line = "";
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && line) { lines.push(line); line = w; } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

// Shrinks the font until the text fits in the given number of lines.
function fit(ctx, text, font, start, min, maxWidth, maxLines) {
  let size = start, lines;
  for (;;) {
    ctx.font = font(size);
    lines = wrap(ctx, text, maxWidth);
    if (lines.length <= maxLines || size <= min) break;
    size -= 2;
  }
  if (lines.length > maxLines) {
    lines = lines.slice(0, maxLines);
    lines[maxLines - 1] = lines[maxLines - 1].replace(/\s*\S*$/, "") + " …";
  }
  return { size, lines };
}

function star(ctx, x, y, r) {
  ctx.beginPath();
  for (let i = 0; i < 16; i++) {
    const a = (Math.PI / 8) * i - Math.PI / 2;
    const rr = i % 2 ? r * 0.72 : r;
    ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
  }
  ctx.closePath();
}

export async function drawCard({ kind, arabic, english, ref, source }) {
  const W = 1080, H = 1350, P = 96;
  const c = document.createElement("canvas");
  c.width = W; c.height = H;
  const ctx = c.getContext("2d");
  try {
    await Promise.all([
      document.fonts.load('60px "Amiri Quran"', arabic || "ب"),
      document.fonts.load('600 40px "Fraunces"'),
      document.fonts.load('500 30px "Plus Jakarta Sans"'),
    ]);
  } catch { /* fall back to system fonts */ }

  // Background: deep emerald night with a gold glow.
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#0d3326"); bg.addColorStop(1, "#05110c");
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  const glow = ctx.createRadialGradient(W * 0.85, 0, 0, W * 0.85, 0, 700);
  glow.addColorStop(0, "rgba(232,192,113,0.30)"); glow.addColorStop(1, "rgba(232,192,113,0)");
  ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);

  // Faint star pattern.
  ctx.strokeStyle = "rgba(243,213,142,0.07)"; ctx.lineWidth = 2;
  for (let y = 60; y < H; y += 150) for (let x = (y / 150) % 2 ? 60 : 135; x < W; x += 150) { star(ctx, x, y, 34); ctx.stroke(); }

  // Gold frame.
  ctx.strokeStyle = "rgba(243,213,142,0.55)"; ctx.lineWidth = 3;
  ctx.strokeRect(40, 40, W - 80, H - 80);
  ctx.strokeStyle = "rgba(243,213,142,0.2)"; ctx.lineWidth = 1.5;
  ctx.strokeRect(54, 54, W - 108, H - 108);

  // Kicker.
  ctx.textAlign = "center"; ctx.direction = "ltr";
  ctx.fillStyle = "#f3d58e";
  ctx.font = '700 28px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText((kind === "ayah" ? "AYAH OF THE DAY" : "HADITH OF THE DAY").split("").join(" "), W / 2, 150);
  ctx.fillStyle = "#f3d58e"; star(ctx, W / 2, 196, 12); ctx.fill();

  // Measure first, then centre the block between the kicker and the footer.
  const maxW = W - P * 2;
  let ar = null;
  if (arabic) {
    ctx.direction = "rtl";
    ar = fit(ctx, arabic, (s) => `${s}px "Amiri Quran", "Amiri", serif`, 64, 34, maxW, kind === "ayah" ? 6 : 5);
    ctx.direction = "ltr";
  }
  const arH = ar ? ar.lines.length * ar.size * 1.75 : 0;
  const top = 250, bottom = H - 260;
  const enRoom = Math.max(3, Math.floor((bottom - top - arH - 120) / 50));
  const en = fit(ctx, `“${english}”`, (s) => `italic 500 ${s}px "Fraunces", Georgia, serif`, 42, 24, maxW, enRoom);
  const enH = en.lines.length * en.size * 1.45;
  const total = arH + (ar ? 90 : 0) + enH;
  let y = top + Math.max(0, (bottom - top - total) / 2);

  if (ar) {
    ctx.direction = "rtl";
    ctx.font = `${ar.size}px "Amiri Quran", "Amiri", serif`;
    ctx.fillStyle = "#ffffff";
    y += ar.size * 1.1;
    for (const l of ar.lines) { ctx.fillText(l, W / 2, y); y += ar.size * 1.75; }
    ctx.direction = "ltr";
    y -= ar.size * 0.75;
    ctx.strokeStyle = "rgba(243,213,142,0.5)"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(W / 2 - 80, y); ctx.lineTo(W / 2 + 80, y); ctx.stroke();
    y += 50;
  }
  ctx.font = `italic 500 ${en.size}px "Fraunces", Georgia, serif`;
  ctx.fillStyle = "rgba(238,245,241,0.92)";
  y += en.size;
  for (const l of en.lines) { ctx.fillText(l, W / 2, y); y += en.size * 1.45; }

  // Reference and brand at the bottom.
  ctx.fillStyle = "#f3d58e";
  ctx.font = '700 32px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(ref, W / 2, H - 200);
  ctx.fillStyle = "rgba(238,245,241,0.6)";
  ctx.font = '500 24px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(source, W / 2, H - 160);
  ctx.fillStyle = "rgba(238,245,241,0.85)";
  ctx.font = '600 30px "Fraunces", Georgia, serif';
  ctx.fillText(BRAND, W / 2, H - 92);

  return c;
}

export async function shareCard(item) {
  const canvas = await drawCard(item);
  const blob = await new Promise((r) => canvas.toBlob(r, "image/png"));
  const name = `${BRAND.toLowerCase()}-${item.kind}-${item.ref.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}.png`;
  const file = new File([blob], name, { type: "image/png" });
  if (navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: item.ref, text: `${item.ref} · ${BRAND}` });
      return "shared";
    } catch (e) {
      if (e?.name === "AbortError") return "cancelled";
    }
  }
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
  return "saved";
}
