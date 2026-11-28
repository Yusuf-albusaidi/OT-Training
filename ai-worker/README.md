# Switching on the AI assistant (optional, about 10 minutes, free tier is enough for a department)

The website is static, so it cannot hold an API key. This small Cloudflare Worker holds the key and talks to Claude.
The site first finds the matching passages in the policies / work instructions, then sends ONLY those passages and the
question to the worker. The AI is instructed to answer only from those passages, cite them, and say "not found" otherwise.
Without the worker the Search page still works and the assistant answers in "document mode" (exact quotes).

1. Create an API key at console.anthropic.com (this is separate from a claude.ai subscription; usage is billed per use, small for short questions).
2. Cloudflare dashboard > Workers & Pages > Create > Worker > deploy, then Edit code, paste `worker.js`, Deploy.
3. Worker > Settings > Variables and Secrets:
   - `ANTHROPIC_API_KEY` = your key (type: Secret)
   - `ALLOWED_ORIGINS` = https://YOUR-USERNAME.github.io   (the address of your GitHub Pages site, no path)
   - `MODEL` (optional) = claude-haiku-5-5
4. Copy the worker URL (https://something.workers.dev) into `aiEndpoint` in `site.js`, commit.
5. Optional: Cloudflare > Security > rate limiting rule on the worker, to cap use.

Notes: staff questions go to the Claude API through your worker; do not ask staff to type patient information.
AI answers can still be wrong, so every answer shows its source passages and a "check the original" line.
