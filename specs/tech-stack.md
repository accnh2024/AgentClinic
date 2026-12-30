# AgentClinic technology stack

Keep the public site, booking flow, and both dashboards in one TypeScript application.

| Technology | Responsibility |
| --- | --- |
| TypeScript | Use strict type checking across UI and server code. |
| Next.js | Use the App Router for pages and server-side data access and mutations. |
| React | Build reusable forms, appointment views, and dashboard components. |
| Tailwind CSS | Share typography, spacing, responsive layouts, and visible focus styles. |
| Prisma | Define the data model, track migrations, and query the database from server code. |
| SQLite | Persist local development data in a file and use isolated databases for tests. |

## Engineering agreements

- Commit the dependency lockfile, migrations, and repeatable sample data. Keep local database files and secrets out of version control.
- Validate booking inputs on the server. Enforce one booking per slot in the database and handle competing requests with a clear recovery path.
- Check identity, role, and record access on the server before exposing private dashboard data.
- Use semantic HTML and keyboard-accessible controls. Check the booking journey on narrow and wide screens in modern browsers.
- Run type checks, linting, automated tests, and a production build before release. Include a browser test for booking and an integration test for competing reservations.

## Open decisions

SQLite is the local development choice. Select the production database, hosting environment, and identity provider before deploying with real agent data.
