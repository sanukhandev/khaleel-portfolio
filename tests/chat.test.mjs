import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import ts from "typescript";

const source = await readFile(new URL("../api/chat.ts", import.meta.url), "utf8");
const js = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const { handleChat } = await import("data:text/javascript;base64," + Buffer.from(js).toString("base64"));
const request = (body) => new Request("http://localhost/api/chat", {
  method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body),
});
const valid = { locale: "en", messages: [{ role: "user", text: "Tell me about Bourn Hall" }] };

test("missing configuration and invalid requests fail cleanly", async () => {
  assert.equal((await handleChat(request(valid))).status, 503);
  for (const body of [null, {}, { ...valid, locale: "fr" }, { ...valid, messages: [] },
    { ...valid, messages: [{ role: "user", text: "x".repeat(1001) }] }]) {
    assert.equal((await handleChat(request(body), "test-key")).status, 400);
  }
});

test("streams text from split CRLF events and omits thought parts", async () => {
  const original = globalThis.fetch;
  try {
    globalThis.fetch = async (_url, options) => {
      const body = JSON.parse(options.body);
      assert.match(body.systemInstruction.parts[0].text, /Bourn Hall/i);
      const event = 'data: ' + JSON.stringify({ candidates: [{ content: { parts: [
        { text: "hidden", thought: true }, { text: "Hello " },
      ] } }] }) + "\r\n\r\n";
      const end = 'data: ' + JSON.stringify({ candidates: [{ content: { parts: [{ text: "Khaleel" }] } }] }) + "\n\n";
      return new Response(new ReadableStream({ start(controller) {
        const encoder = new TextEncoder();
        for (const part of [event.slice(0, 13), event.slice(13, -1), event.slice(-1), end]) controller.enqueue(encoder.encode(part));
        controller.close();
      } }));
    };
    const response = await handleChat(request(valid), "test-key");
    assert.equal(response.status, 200);
    assert.equal(await response.text(), "Hello Khaleel");
  } finally { globalThis.fetch = original; }
});

test("upstream failures return a safe error", async () => {
  const original = globalThis.fetch;
  try {
    globalThis.fetch = async () => new Response("upstream details", { status: 429 });
    const response = await handleChat(request(valid), "test-key");
    assert.equal(response.status, 502);
    assert.deepEqual(await response.json(), { error: "unavailable" });
    globalThis.fetch = async () => { throw new Error("timeout"); };
    assert.equal((await handleChat(request(valid), "test-key")).status, 502);
  } finally { globalThis.fetch = original; }
});
