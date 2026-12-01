#!/usr/bin/env node
/**
 * Baixa o modelo de amostra oficial "Hiyori" (Live2D Inc.) para public/models/hiyori.
 * Licença: Live2D Free Material License — https://www.live2d.com/eula/live2d-free-material-license-agreement_en.html
 * O modelo NÃO é versionado no git; cada ambiente (local/Vercel) o baixa com este script.
 *
 * Nunca falha o build: se o download não for possível, o app usa o avatar SVG de fallback.
 * Variáveis: LIVE2D_SKIP=1 pula o download.
 */
import { mkdir, writeFile, access } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dest = join(root, "public", "models", "hiyori");
const BASE = "https://raw.githubusercontent.com/Live2D/CubismWebSamples/develop/Samples/Resources/Hiyori/";

const FILES = [
  "Hiyori.model3.json",
  "Hiyori.moc3",
  "Hiyori.physics3.json",
  "Hiyori.pose3.json",
  "Hiyori.userdata3.json",
  "Hiyori.cdi3.json",
  "Hiyori.2048/texture_00.png",
  "Hiyori.2048/texture_01.png",
  ...["01", "02", "03", "04", "05", "06", "07", "08", "09", "10"].map((n) => `motions/Hiyori_m${n}.motion3.json`),
];

async function exists(p) {
  try {
    await access(p);
    return true;
  } catch {
    return false;
  }
}

async function main() {
  if (process.env.LIVE2D_SKIP === "1") return console.log("[live2d] LIVE2D_SKIP=1 → pulando.");
  if (await exists(join(dest, "Hiyori.model3.json")) && (await exists(join(dest, "Hiyori.moc3")))) {
    return console.log("[live2d] Hiyori já presente em public/models/hiyori.");
  }
  console.log("[live2d] Baixando modelo Hiyori (amostra oficial Live2D)…");
  for (const f of FILES) {
    const res = await fetch(BASE + f);
    if (!res.ok) throw new Error(`${f}: HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    const out = join(dest, f);
    await mkdir(dirname(out), { recursive: true });
    await writeFile(out, buf);
    process.stdout.write(".");
  }
  console.log(`\n[live2d] OK → ${dest}`);
}

main().catch((e) => {
  console.warn(`\n[live2d] Não foi possível baixar o modelo (${e.message}). O app usará o avatar SVG de fallback.`);
  process.exit(0);
});
