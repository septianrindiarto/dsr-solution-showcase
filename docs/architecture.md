# Architecture

```mermaid
flowchart LR
  subgraph Users
    A[Agency staff<br/>admin panel]
    C[Client company<br/>portal]
    D[Driver<br/>installable app]
    P[Public visitors<br/>catalogue & booking]
  end
  A & C & D & P -->|HTTPS| N[Nginx<br/>static web app + API proxy]
  N --> API[Node.js / Express API]
  API --> R[Routes<br/>auth · permission · validation]
  R --> S[Services<br/>database work, scoping]
  S --> CORE[Pure rule modules<br/>pricing · tax · contracts · forms · books<br/>unit-tested]
  S --> DB[(PostgreSQL)]
  API --> J[Scheduled jobs<br/>monthly codes · reminders · alerts]
  API --> X[E-mail / chat notifications<br/>payment gateway webhook]
```

## Main design choices

| Choice | Why |
|---|---|
| **Pure rule modules** for every calculation (prices, taxes, overtime, contract months, bookkeeping entries) | The same rules run on the server and in the browser preview, and they are unit-tested without a database. |
| **Multi-tenancy by organisation** in every read | Agencies see their own clients; client companies see only themselves; drivers only their own jobs. |
| **Permission catalogue + role templates** | Roles are data, not code: any role can be copied and adjusted per organisation; changes are audited. |
| **One booking code, many order rows** | A booking with several cars stays one unit for claiming, invoicing and cancelling, while each car keeps its own price, driver and route. |
| **Documents built from one calculation** | Screen preview, PDF and Word all use the same numbers; an issued invoice keeps a snapshot of what it printed. |
| **Books posted automatically** | Invoices and payments create and correct their own journal entries, so the financial reports never drift from billing. |
| **Encryption at rest** for personal documents and sensitive fields | Driver and company documents are never public files; they are served only through checked, authenticated requests. |
| **Idempotent SQL migrations** | Every migration can run again safely; a small runner records what was applied. |
| **Sessions with idle timeout** and one live login per user | Shared office computers stay safe; drivers on phones get a longer session. |

## Delivery

Development on a feature branch → merge to the production branch → GitHub Actions deploys to a
single VPS (Nginx + PM2) → database migrations run on request → nightly encrypted backups off-site.
