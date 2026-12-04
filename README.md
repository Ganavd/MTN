# MTN — Master The News

Open-source economic news and XAU/USD research project. Developer: **Bagus Argana**.

## Current implementation

- Responsive, Indonesian-language calendar landing page and dedicated article routes (`/nfp`, `/cpi`, `/ppi`, `/fomc`, `/jobless-claims`, `/ism-services`, `/ism-manufacturing`).
- Separate, educational indicator chains for each release; accordions describe what each input measures and its limitations.
- Trading-terminal-inspired M1 scenario preview: nine varied schematic candles and an illustrative decisive tenth candle, with a BUY/SELL scenario switch.
- Account menu and article actions are interface prototypes. Shared authentication, saved items, views/likes, and discussion storage are **not implemented**.
- Calendar, release dates, forecast, previous, actual, market prices, and counts are **not connected to a live provider**. No invented values are presented as live. The chart is a scenario illustration, not historical price data or a prediction.

## Run locally

Requires Node.js 20.9+.

```bash
npm install
npm run dev
```

Open http://localhost:3000. Validate with `npm run typecheck` and `npm run build`.

## Live-data and community roadmap

1. Choose licensed calendar, consensus, and XAU/USD providers. Use official BLS, BEA, Department of Labor, Federal Reserve, and ISM releases where their terms permit; calendar consensus and market prices may require a separate licensed feed. Do not scrape publisher sites or disguise copied articles/images.
2. Implement server-side provider adapters, normalized event schemas, provenance/timestamps, caching, validation, and rate limiting. Keep credentials out of browser code.
3. Persist vintage snapshots for previous/forecast/actual/revisions and M1 candles. Backtests must use only data available at the time, account for time zones, revisions, spread, and slippage, and report sample size and out-of-sample results.
4. Add account authentication, per-user saves/likes, genuine counters, and real-time discussion using a secured backend. Enforce the H-1 comment window on the server from the verified release schedule; add moderation, reporting, anti-spam, privacy, and retention controls.
5. Add automated tests, CI, security review, monitoring, backups, accessibility checks, and load tests before serving thousands of users.

The current H-1 copy describes the intended behavior; it does not pretend to unlock on a schedule until verified calendar data is connected.

## Security and disclaimer

This prototype is not production-ready or a security certification. Never trust client-side timestamps, counters, or authorization. Validate and rate-limit server actions; sanitize/render user text safely; protect secrets; configure a restrictive Content Security Policy before deployment.

Educational research only, not financial advice or a guarantee of direction or accuracy. News can trigger volatile, two-sided price moves. Third-party data and media are governed by their own licenses; this project's original code is MIT-licensed.
