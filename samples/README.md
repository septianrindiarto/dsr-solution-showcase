# Code samples

Small, simplified rewrites of patterns used in DSR Solution. They are illustrations for this
portfolio, not the production code.

| File | Pattern |
|---|---|
| `split-amount.js` | Split a charge over invoice lines in whole numbers that add up exactly (largest remainder). |
| `template-tags.js` | Fill editable document sentences with `{TAG}` values and flag unknown tags. |
| `group-bookings.js` | Treat several order rows that share one booking code as one booking. |
| `swr-cache.js` | Stale-while-revalidate cache for a single-page app, invalidated by key prefix. |

Run the tests: `node --test samples/samples.test.js` (Node.js 20+).
