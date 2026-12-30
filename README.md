# Khanh Nguyen's Portfolio

My personal portfolio: a static HTML, CSS and JavaScript site hosted on GitHub Pages at
[thuykhanh2642.github.io](https://thuykhanh2642.github.io), plus a small Cloudflare Worker
that powers the "Ask me" chat page.

## Pages

- `index.html`: home
- `projects.html`: all projects
- `xfc.html`, `stock.html`, `shifter.html`: project pages
- `resume.html`: resume
- `contact.html`: contact details
- `ask.html`: AI portfolio guide (prototype)

## Run the site locally

The site has no build step. From the project folder, start any static file server, for example:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

The chat page needs the Worker. The live Worker only accepts requests from the published site, so
to test chat locally, run your own copy and temporarily point `chat-config.js` at it. See
[worker/README.md](worker/README.md) for setup, deployment and the private conversation dashboard.
