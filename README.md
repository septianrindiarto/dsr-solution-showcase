# DSR Solution — car-rental management platform

A web platform for car-rental agencies and the companies that rent from them. One system
covers the whole flow: a booking comes in, an agency claims it, assigns a car and a driver,
the trip is run from a driver app, and the agency bills it — invoices, tax invoices and
bookkeeping included. Long-term corporate contracts get their own monthly, overtime and
expense forms that both sides approve before anything is billed.

> This repository presents the project. The source code is private.

## Highlights

- **Bookings with several vehicles** — one booking code, one line per car; claim, confirm, assign, finish or cancel as one.
- **Three surfaces, two account types** — agency admin panel, client company portal, and an installable driver app; agencies and client companies each see only their own data.
- **Long-term contracts** — contracts drafted and negotiated by either side, required documents, two-side approval, amendments; monthly per-unit forms plus overtime, business-trip and operational-cost forms, each approved by agency and client.
- **Billing** — invoice, receipt and cover letter generated as PDF or Word from one calculation; tax profile per client; tax-invoice register that mirrors the national e-invoicing system; online payment links.
- **Bookkeeping** — double-entry books posted automatically from invoices and payments, guided transaction entry, cash-book import, period locks and the standard financial reports.
- **Fleet & drivers** — maintenance plans by kilometre and date, document expiry alerts, replacement units, incident reports from the road, driver accounts.
- **Analytics** — revenue and net per unit, year-over-year, unit payback, and a receivables forecast.
- **Access control** — role templates built from a permission catalogue, per-user adjustments, login sessions with idle timeout, audit of access changes.
- **Configurable documents** — letterhead, logo, signers, bank accounts and every printed sentence editable per agency, with tags such as `{UNIT}` and `{TANGGAL}`.

## Screenshots

See [`screenshots/`](screenshots/) — all taken with demo data.

## Tech stack

| Layer | Tools |
|---|---|
| Frontend | React 19, Vite 7, React Router 7, Tailwind CSS v4, installable PWA for drivers |
| Backend | Node.js 22, Express 5, Zod validation, cookie-based auth |
| Data | PostgreSQL, Drizzle ORM, hand-written idempotent SQL migrations |
| Documents | PDF generated in the browser, Word (.docx) written as raw OOXML |
| Quality | Pure business-rule modules covered by `node:test` unit tests |
| Operations | Single VPS, Nginx, PM2, Let's Encrypt, GitHub Actions deploy, scheduled jobs, nightly backups |

## Architecture

See [`docs/architecture.md`](docs/architecture.md) for the diagram and the main design choices,
and [`docs/features.md`](docs/features.md) for what each module does.

## Code samples

[`samples/`](samples/) holds a few small, rewritten examples of patterns used in the project
(they are simplified illustrations, not production code).

## Live demo

https://dsrappai.com — demo access on request.

---

© 2026 <YOUR NAME>. All rights reserved. See [LICENSE](LICENSE).
