# MTN — Master The News

Open-source foundation for an Indonesian-language economic news, learning, and XAU/USD market-reaction research platform. Developer attribution: **Bagus Argana**.

## Current status

This repository contains a responsive Next.js UI prototype. It is intentionally honest about its limitations: calendar entries and the candlestick preview are illustrative demo content; no live economic calendar, news feed, price feed, forecasting model, user accounts, or shared comment backend is connected. The sample dates are not a current trading calendar. Do not use the demo as a trading signal.

The prototype includes a monochrome, mobile-first dashboard; event filters; an explainable macro-analysis chain; a schematic ten-candle M1 preview; reaction-measurement placeholders; and an H-1 discussion UI. Demo comments stay in the current browser session and are not shared or persisted.

## Run locally

Requirements: Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open http://localhost:3000. Validate a production build with `npm run build`, then run it with `npm start`.

## Next steps

1. Select licensed economic-calendar and market-price providers; retain attribution and respect their terms. Do not scrape or lightly rewrite copyrighted publisher articles/images.
2. Implement server-side provider adapters, validation, caching, rate limits, and database migrations. Keep API keys in deployment secrets, never client code.
3. Persist event snapshots (forecast, actual, previous, revisions, observation timestamp) and price candles so backtests avoid look-ahead bias.
4. Build and evaluate probabilistic models with out-of-sample, walk-forward tests; publish sample size, definitions, costs, and calibration—not unsupported accuracy claims.
5. Add authenticated community discussions with H-1 opening/closing enforced on the server, moderation/reporting, spam protection, privacy notice, and retention controls. The current client-only demo is not a public discussion service.
6. Add automated tests, CI, dependency updates, monitoring, backups, and load testing before a public launch.

## Security and production readiness

Basic response headers are configured in `next.config.ts`. This is a starting point, not a security certification. Before deployment, review the threat model, implement server-side authorization and input validation, add a restrictive Content Security Policy compatible with the hosting setup, protect secrets, configure abuse controls, and run dependency/build/security checks. Never treat user-generated comments as trusted HTML; render them as text.

## License

MIT for this repository's original code. Third-party data, logos, and news content are not covered by this license and remain subject to their own terms.

## Disclaimer

MTN is an educational research project, not financial advice or a guarantee of market direction or accuracy. News can produce volatile, two-sided price reactions. Test models and interfaces with historical/demo data before any real-world use.
