# QMS Compass

Independent Turkish/English community testnet helper. The TR/EN control switches interface copy, help, results and errors, persists the preference locally, and formats numbers for the selected language. No wallet connection, signatures, analytics, secrets or transactions. Queries the public QMS JSON-RPC endpoint from the browser.

Features: connection and chain ID check, latest/finalized block, block timestamp copy, balance and nonce at a pinned block, transaction receipt and finality, troubleshooting links. Network errors are explicit; no fabricated fallback data.

Serve `dist` with a static HTTP server. No build dependencies. Requires internet access and RPC CORS permission. Google Fonts are optional; system fonts are fallback.

## Local development

Requires Node.js 22 or later. No dependency installation or API keys are needed.

```sh
npm run dev
```

Open http://127.0.0.1:4873. Run `npm run check` for syntax checks or `npm run test:live` for read-only RPC integration checks.

## Deploy to Vercel

Import this repository in Vercel. The included `vercel.json` selects the static `dist` directory and runs syntax checks. No environment variables are needed. GitHub pushes can automatically deploy after connecting the repository to the Vercel project.

## Usage disclosure

`/usage/` contains a public, manually maintained adoption and measurement disclosure. It distinguishes the builder-reported count of confirmed external users from an unavailable analytics-derived monthly active-user count. It is not an analytics dashboard. Update the page when the project's adoption or measurement method changes.

Known limits: native QMS only; no token indexer or account transaction history. Failed transaction receipts do not reveal an exact revert reason. Public RPC is rate limited. No automatic polling. The site is not affiliated with QMS.
