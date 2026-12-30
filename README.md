# AgentClinic

## Run locally

Use Node.js 24 LTS and its bundled npm. From the repository root, run

```sh
npm ci
npm run dev
```

Open [AgentClinic](http://localhost:3000). The home page links to a static
booking placeholder. Neither page requires credentials or a database.

## Verify a clean checkout

After `npm ci`, stop any running development server for this checkout.
Install Playwright's headless Chromium and run the merge checks.

```sh
npx playwright install chromium --only-shell
npm run typecheck
npm run lint
npm test
npm run build
```

On Linux, add `--with-deps` to the browser installation command if system
libraries are missing. Playwright starts and stops a development server on
port 3100 and checks both pages at 375 and 1280 CSS pixels.
Use `npm start` to preview the production build on port 3000.

## Input from stakeholders

- Mary in engineering wants a reliable site with a popular stack based on TypeScript, giving agents and staff a dashboard for easy access.
- Susan in product has a set of features about agents and their ailments, therapies, and booking appointments.
- Steve in marketing wants an attractive site that works well with a modern browser.
