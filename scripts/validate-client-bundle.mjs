import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { gzipSync } from "node:zlib";

const dist = new URL("../dist/", import.meta.url);
const manifest = JSON.parse(readFileSync(new URL(".vite/manifest.json", dist), "utf8"));
const visited = new Set();
const initial = new Set();
function visit(key) {
  if (visited.has(key)) return;
  visited.add(key);
  const chunk = manifest[key];
  assert(chunk, `Missing manifest chunk: ${key}`);
  if (chunk.file.endsWith(".js")) initial.add(chunk.file);
  for (const dependency of chunk.imports ?? []) visit(dependency);
}
visit("index.html");
const byteSize = (files) => [...files].reduce((bytes, file) =>
  bytes + gzipSync(readFileSync(new URL(file, dist))).length, 0);
const initialSize = byteSize(initial);
const totalSize = byteSize(new Set(Object.values(manifest).map((chunk) => chunk.file).filter((file) => file.endsWith(".js"))));
console.log(`Client JavaScript gzip: ${initialSize} initial / ${totalSize} total bytes`);
assert(initialSize <= 75_000, "Initial JavaScript exceeds 75,000 bytes gzip");
for (const name of ["AboutPage", "WorksPage", "CaseStudyPage"]) {
  const entry = manifest[`src/pages/${name}.tsx`];
  assert(entry?.isDynamicEntry && !initial.has(entry.file), `${name} must load on demand`);
}
