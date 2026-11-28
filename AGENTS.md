# Repository Guidelines

## Project Structure & Module Organization

ShopLedger is a small CommonJS/Express app with a browser UI and JSON-file storage. `server.js` wires the app and routes; `routes/` contains the products, orders, customers, and reports endpoints. Business logic lives in `lib/` (pricing, tax, coupons, inventory, orders, ledger, dates, reports, invoice, and store). `config.js` holds shop and application settings. `data/db.json` is the local data store. Frontend files are in `public/` (`index.html`, `js/`, `css/`). `docs/shopledger-architecture.svg` diagrams the app. There is no dedicated tests directory.

## Build, Test, and Development Commands

- `npm install` installs the dependencies declared in `package.json`.
- `npm start` runs the Express server on `PORT`, or port `3000` by default.
- `npm test` is currently a placeholder that exits with an error; no automated test suite is configured.

There is no separate build, lint, or formatting command. For code changes, manually check affected routes and UI flows; do not treat `npm test` as validation.

## Coding Style & Naming Conventions

Follow the existing style: two-space indentation, semicolons, single-quoted strings, CommonJS `require`/`module.exports`, and `camelCase` functions and variables. Use lowercase plural filenames for route modules (for example, `routes/orders.js`) and descriptive lowercase filenames for libraries. Keep HTTP handling in `routes/` and reusable business rules in `lib/`.

## Testing Guidelines

No test framework or coverage requirement is present. If adding tests, first introduce a test runner and document its command; name tests after the module or behavior they cover. For manual verification, start with `npm start` and exercise relevant UI/API paths using disposable data or a backup of `data/db.json`.

## Commit & Pull Request Guidelines

Recent history uses short, lowercase descriptive subjects (for example, `invoice page for accountant`). Keep commits focused and use a concise summary. Pull requests should describe behavior changes, list verification performed, note any `data/db.json` or configuration impact, and include a screenshot for visible UI changes. Link an issue when one exists.

## Security & Data

Do not commit real credentials or customer data. `config.js` currently contains a hardcoded admin key; use a secure environment-based value before any shared deployment. The app writes business data directly to `data/db.json`, so preserve a backup before manual data changes.
