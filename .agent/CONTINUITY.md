---
noteId: "8cb3eb50be1811f188fc854e24022fc7"
tags: []

---

# Portfolio Continuity

- The first visit follows the system light or dark setting; the header button switches and the choice is kept in local storage. `theme.js` sets it in the head before the page paints.
- The visual direction is a plain technical portfolio (see DESIGN.md): light palette from the Kessler Game plots, dark palette from Shifter. It replaced the green "Field Notes" look on December 31, 2026.
- Typography is Libre Franklin only.
- There is no decorative motion. Site copy is professional and technical; the rules are under Writing in DESIGN.md.
- Keep project claims grounded in supplied evidence and prefer real project screenshots, gameplay, or artifacts over decorative visual filler.
- `ask.html` is a transparent AI portfolio guide, not an impersonation of Khanh. It sends questions only to the separately deployed `worker/` Cloudflare Worker.
- The Worker uses the approved facts in `worker/src/knowledge.js`, restricts browser origins, rate-limits requests, and keeps the Gemini API key out of GitHub Pages. `chat-config.js` points to `https://khanh-portfolio-chat.thuykhanh2642.workers.dev/ask`.
- Conversation logging and a private owner dashboard are implemented locally in `worker/`. `CHAT_DB` stores accepted questions, replies/failures, anonymous visit IDs, and timestamps; no visitor IPs or identities are persisted. Visits are grouped with a browser-session UUID. Messages expire from dashboard queries after 30 days and are removed by an hourly Worker schedule.
- The dashboard is served at the Worker URL ending in `/admin/`, uses a `CHAT_ADMIN_PASSWORD` secret (at least 10 characters, lowered from 32 at the user's explicit request), signed eight-hour HttpOnly/SameSite cookies, and owner-only read endpoints. The public Ask page discloses transcript storage. Preserve Gemini `store: false` for provider-side request logging.
- On October 2, 2026, created the dedicated `khanh-portfolio-conversations` D1 database (`cf3e7107-c1d7-45b1-91e6-2957b58d5970`), replaced the placeholder `CHAT_DB` ID, and applied migration `0001_chat_turns.sql`. Cloudflare authentication is working.
- The user explicitly approved GitHub Pages publication and Worker deployment with 30-day logging. Published the visitor notice and visit IDs to `main` in commit `57efe31`, verified both live, then deployed the Worker with its hourly retention schedule. Current version `bd97151b-8f36-464d-83df-fe02778f7af4` lowers the owner password minimum to 10 characters. Logging is LIVE: two non-private browser questions prefixed "Deployment test:" and their Gemini replies were verified in D1 under one visit. Keep these recognizable test records unless the user authorizes deletion.
- The user explicitly requested a 10-character owner password minimum on October 2, 2026. Deployed the change; all 12 tests passed, including 10-character login and rejection at 9. The existing login rate limiter and signed cookies remain. Live session and transcript endpoints return 401 without an owner cookie, confirming the saved secret meets the minimum and transcripts require sign-in. Actual owner sign-in remains for the user to verify; never request or read the secret. Setup instructions are in `worker/README.md`.
