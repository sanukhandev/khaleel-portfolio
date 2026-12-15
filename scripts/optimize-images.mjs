import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { createSharpProcessor, optimizeLocalImages } from "@zaakiyjs/image/node";

const projectRoot = process.cwd();
const inputRoot = path.join(projectRoot, "public");
const stageRoot = path.join(projectRoot, "node_modules", ".cache", "zaakiy-image-stage");
const outputDir = path.join(projectRoot, "public", "_zaakiy", "images");
const manifestOut = path.join(projectRoot, "src", "data", "image-manifest.json");

const RASTER_EXTS = new Set([".png", ".jpg", ".jpeg", ".webp"]);

function pickWidths(relFile) {
  if (relFile.startsWith("assets/hero/cards/")) return [320, 480, 640];
  if (relFile === "assets/hero/khaleel-portrait.png") return [192, 440, 640];
  if (relFile.startsWith("assets/clients/")) return [160, 320];
  if (relFile.startsWith("assets/testimonials/")) return [160, 240];
  if (relFile.startsWith("assets/tools/")) return [140];
  if (relFile.startsWith("assets/about/")) return [160, 320];
  if (relFile.startsWith("assets/services/")) return [320, 600];
  if (relFile.startsWith("assets/projects/")) return [480, 768, 1080];
  return [640, 1080, 1520];
}

function collectImages(dir, base = "") {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = base ? `${base}/${entry.name}` : entry.name;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (rel === "assets/reference" || rel.startsWith("_zaakiy")) continue;
      results.push(...collectImages(full, rel));
    } else if (RASTER_EXTS.has(path.extname(entry.name).toLowerCase())) {
      results.push(rel);
    }
  }
  return results;
}

function trueExt(format) {
  if (format === "jpeg") return ".jpg";
  if (format === "png") return ".png";
  if (format === "webp") return ".webp";
  return null;
}

async function main() {
  const relFiles = collectImages(path.join(inputRoot, "assets"), "assets").sort();
  const directSources = [];
  const stagedSources = [];
  const pathToId = {};

  fs.rmSync(stageRoot, { recursive: true, force: true });
  fs.mkdirSync(stageRoot, { recursive: true });

  for (const relFile of relFiles) {
    const absFile = path.join(inputRoot, relFile);
    const meta = await sharp(absFile).metadata();
    const ext = path.extname(relFile).toLowerCase();
    const expected = ext === ".png" ? "png" : ext === ".webp" ? "webp" : "jpeg";
    if (!meta.width || !meta.height || meta.width < 16 || meta.height < 16) {
      continue;
    }
    const id = relFile
      .replace(/^assets\//, "")
      .replace(/[^A-Za-z0-9_.-]+/g, "_");
    pathToId[`/${relFile}`] = id;

    if (meta.format === expected) {
      directSources.push({
        id,
        file: relFile,
        widths: pickWidths(relFile),
        quality: 76,
        formats: ["avif", "webp"],
      });
    } else {
      const normalizedExt = trueExt(meta.format);
      if (!normalizedExt) continue;
      const stagedRel = `${id}${normalizedExt}`;
      fs.copyFileSync(absFile, path.join(stageRoot, stagedRel));
      stagedSources.push({
        id,
        file: stagedRel,
        widths: pickWidths(relFile),
        quality: 76,
        formats: ["avif", "webp"],
      });
    }
  }

  const processor = createSharpProcessor(sharp, "sharp-0.34");
  const mergedImages = {};
  let totalOrig = 0;
  let totalOut = 0;
  let totalFiles = 0;
  let buildId = "";

  // Reuse existing manifest entries if present and only build missing, or build all cleanly
  if (directSources.length > 0) {
    const res1 = await optimizeLocalImages({
      inputRoot,
      outputDir,
      publicPath: "/_zaakiy/images/",
      images: directSources,
      processor,
    });
    Object.assign(mergedImages, res1.manifest.images);
    totalOrig += res1.originalBytes;
    totalOut += res1.totalOutputBytes;
    totalFiles += res1.outputs.length;
    buildId = res1.manifest.buildId;
  }

  if (stagedSources.length > 0) {
    const res2 = await optimizeLocalImages({
      inputRoot: stageRoot,
      outputDir,
      publicPath: "/_zaakiy/images/",
      images: stagedSources,
      processor,
    });
    Object.assign(mergedImages, res2.manifest.images);
    totalOrig += res2.originalBytes;
    totalOut += res2.totalOutputBytes;
    totalFiles += res2.outputs.length;
    buildId = `${buildId}-${res2.manifest.buildId.slice(0, 12)}`;
  }

  fs.rmSync(stageRoot, { recursive: true, force: true });

  const byPath = {};
  for (const [assetPath, id] of Object.entries(pathToId)) {
    const entry = mergedImages[id];
    if (entry) byPath[assetPath] = entry;
  }

  fs.writeFileSync(
    manifestOut,
    JSON.stringify(
      {
        schema: "zaakiy.image-manifest/1",
        buildId,
        byPath,
      },
      null,
      2
    ) + "\n",
    "utf8"
  );

  console.log(
    `Optimized ${Object.keys(byPath).length} images -> ${totalFiles} files (${(totalOrig / 1024).toFixed(1)} KiB original -> ${(totalOut / 1024).toFixed(1)} KiB total across AVIF/WebP/fallback)`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
