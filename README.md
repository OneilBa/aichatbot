# Folio AI — Stitch + Puter
A static AI chat workspace based on the exported Stitch screens.

## Run on Windows
1. Fetch/pull main in GitHub Desktop and open the repository folder in VS Code.
2. Open a terminal in the repository root (where index.html is).
3. Run `py -m http.server 8080` (or `python -m http.server 8080`).
4. Open http://localhost:8080/ in your browser. Keep the terminal running; Ctrl+C stops it.
If Python is not installed and Node.js is available, use `npx http-server . -p 8080` (may download http-server). Do not open index.html via file://.

## Features
Puter AI chat, selectable model, Markdown with sanitized HTML, code copying, local browser thread history and search, new threads and prompt starters. The original Stitch exports are preserved in their original folder. The model selector includes default, GPT-6 and Llama 4; model availability depends on Puter. Sign in if prompted. Puter uses user-pays billing; credits or charges may apply. No API key is stored in this project. Internet is required for Puter and CDN assets. History is local to this browser and origin, not synced. The reasoning toggle is a UI preference only; it does not change the model's reasoning settings. Slash and context buttons insert text, not actual commands or file attachments. Prompt library inserts a starter. AI responses have no guaranteed accuracy.

## Files
- index.html: integrated workspace shell and Stitch styling
- ai.js: chat, Markdown rendering, local history, model selection
- stitch_ai_application_main_dashboard/: original Stitch exports and design system
