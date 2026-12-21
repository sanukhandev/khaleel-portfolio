import { readFile, writeFile } from "node:fs/promises";
import { createServer } from "vite";

const server = await createServer({ configFile: false, optimizeDeps: { noDiscovery: true, include: [] }, server: { middlewareMode: true }, appType: "custom" });
try {
  const { buildDocuments } = await server.ssrLoadModule("/src/lib/chat-retrieval.ts");
  const knowledge = Object.fromEntries(["en", "ar"].map(locale => [
    locale, buildDocuments(locale).map(({ title, text }) => ({ title, text: text.slice(0, 1600) })),
  ]));
  const path = new URL("../api/chat.ts", import.meta.url);
  const source = await readFile(path, "utf8");
  const pattern = /\/\* KNOWLEDGE_START \*\/[\s\S]*?\/\* KNOWLEDGE_END \*\//;
  if (!pattern.test(source)) throw new Error("Knowledge markers missing");
  const updated = source.replace(pattern, () => `/* KNOWLEDGE_START */ ${JSON.stringify(knowledge, null, 2)} /* KNOWLEDGE_END */`);
  if (process.argv.includes("--check")) {
    if (updated !== source) throw new Error("Chat knowledge is stale. Run pnpm sync:chat-knowledge.");
  } else {
    await writeFile(path, updated);
  }
} finally {
  await server.close();
}
