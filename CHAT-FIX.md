# Portfolio chat

The Vercel endpoint is self-contained and uses a local, bilingual portfolio
snapshot to select relevant excerpts. Chat requests no longer require a
Gemini embedding request or a cold-start index. Generation still requires
GEMINI_API_KEY (or GOOGLE_GENERATIVE_AI_API_KEY) in the server environment.
Optionally set GEMINI_MODEL to an available Gemini model ID. The default is
gemini-2.5-flash.

After changing portfolio or résumé content, run `pnpm sync:chat-knowledge`
and commit the updated endpoint. Run `pnpm test:chat` to check the snapshot
and exercise validation, streaming and upstream failures. Run `pnpm build`
for the production build.

For deployment verification, send an invalid JSON body to POST /api/chat.
A configured function returns 400 for an invalid body. A missing key returns
503. Then test a portfolio question in the widget. Check Vercel function logs
if the platform returns FUNCTION_INVOCATION_FAILED.
