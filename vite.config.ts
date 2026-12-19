import path from "node:path";
import { createLogger, defineConfig, loadEnv, type Plugin } from "vite";
import { zaakiyPlugin } from "@zaakiyjs/vite-plugin";

function chatApiPlugin(): Plugin {
  let apiKey: string | undefined;

  return {
    name: "khaleel-chat-api",
    configResolved(config) {
      const env = loadEnv(config.mode, config.root, "");
      apiKey = env.GEMINI_API_KEY || process.env.GEMINI_API_KEY;
    },
    configureServer(server) {
      server.middlewares.use("/api/chat", async (req, res, next) => {
        if (req.url && req.url !== "/" && !req.url.startsWith("/?")) {
          next();
          return;
        }
        try {
          const mod = await server.ssrLoadModule("/server/chat-handler.ts");
          await mod.handleChatRequest(req, res, apiKey);
        } catch (error) {
          console.error("Chat API middleware error:", error);
          if (!res.headersSent) {
            res.statusCode = 500;
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify({ error: "unavailable" }));
          }
        }
      });
    },
  };
}

const logger = createLogger();
const originalWarn = logger.warn.bind(logger);
logger.warn = (msg, options) => {
  if (msg.includes("[ZSTY_UNKNOWN_UTILITY]")) return;
  originalWarn(msg, options);
};

export default defineConfig({
  customLogger: logger,
  build: { manifest: true },
  plugins: [zaakiyPlugin({ configFile: "./zaakiy.config.ts" }), chatApiPlugin()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
