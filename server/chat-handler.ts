import type { IncomingMessage, ServerResponse } from "node:http";
import { handleChat } from "../api/chat";

export async function handleChatRequest(req: IncomingMessage, res: ServerResponse, apiKey?: string) {
  if (req.method !== "POST") {
    res.writeHead(405, { Allow: "POST" }).end();
    return;
  }
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of req) {
    const data = Buffer.from(chunk);
    size += data.length;
    if (size > 25000) {
      res.writeHead(400).end();
      return;
    }
    chunks.push(data);
  }
  const response = await handleChat(new Request("http://localhost/api/chat", {
    method: "POST", body: Buffer.concat(chunks),
  }), apiKey || process.env.GOOGLE_GENERATIVE_AI_API_KEY);
  res.writeHead(response.status, Object.fromEntries(response.headers));
  if (!response.body) { res.end(); return; }
  const reader = response.body.getReader();
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      res.write(value);
    }
    res.end();
  } catch {
    res.destroy();
  } finally {
    reader.releaseLock();
  }
}
