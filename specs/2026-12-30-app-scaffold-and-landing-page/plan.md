# First working booking - implementation plan

Follow [roadmap phases 01-08](../roadmap.md#first-working-booking) in order. The placeholder and database-free setup apply only to the Phase 01 baseline.

## Phase 01 - Scaffold and landing page

### 1. Scaffold the application

- [x] Initialize one Next.js App Router application in the repository root. Preserve the README and specs.
- [x] Enable strict TypeScript, React, Tailwind CSS and ESLint. Commit the dependency lockfile and ignore generated output and local secrets.
- [x] Document the supported Node version, clean install, local startup and verification commands in the README.

### 2. Build the minimal AgentClinic home page

- [x] Replace the starter content at `/` with a descriptive page title and a single main landmark containing an AgentClinic H1.
- [x] Place the short mission statement below the heading. Check that the home page loads directly and on refresh.

### 3. Connect the home page to booking

- [x] Add one "Book an appointment" link to `/book` below the mission statement.
- [x] Style the page for readable line lengths, narrow screens and visible keyboard focus.

### 4. Add the booking placeholder

- [x] Implement /book with a distinct page title and "Book an appointment" heading.
- [x] Explain that booking is not available yet. Keep the route static and safe to reload.

### 5. Verify the feature

- [x] Add a browser test for the home page and booking link using the assertions in [validation.md](validation.md).
- [x] Document browser setup and the test command. Run every merge check and prepare the results for the pull request.

### Pull request verification

On Windows with Node 24.24.0, `npm ci`, Chromium setup, `npm run typecheck`,
`npm run lint`, `npm test` and `npm run build` passed. Both routes were prerendered.
Both Chromium tests passed at 375 and 1280 CSS pixels, including Tab, Enter,
Back, direct navigation and reloads. Production screenshots at both widths
showed readable wrapping, no clipping and a clear focus ring on the booking link.

- [ ] Post the verification results in the pull request.

## Phase 02 - Local persistence

- [x] Add Prisma and file-backed SQLite. Include the lockfile, Agent migration and repeatable seed for one fictional agent. Ignore local databases, journals and secrets.
- [x] Document migration and seed commands in the README. Give tests a separate database and verify a second seed keeps the same identity.

## Phase 03 - Explain care

- [x] Migrate and seed one ailment linked to one therapy. Read both on the server at /book and show the observation, possible cause and review goal from [requirements.md](requirements.md).
- [x] Update the placeholder test to check the care copy. Keep availability explicit until saving works.

## Phase 04 - Choose a time

- [x] Add therapy slots with UTC start times. Seed multiple future choices relative to the seed clock without moving booked times.
- [x] Render labeled choices and an empty state. Replace the no-form assertion with selection checks. Keep submission unavailable through this phase.

## Phase 05 - Save a reservation

- [x] Migrate Booking with agent and slot references and a unique slot constraint. Resolve therapy through the slot.
- [x] Connect the form to a server mutation. Resolve the sample agent, validate the slot against current data and server time, then insert atomically. Test rejection and persistence against SQLite.
- [x] Remove the unavailable message and obsolete test expectations. Show pending and failure states and report success only after commit.

## Phase 06 - Read the saved appointment

- [x] Redirect successful submissions to a confirmation URL keyed by booking ID. Read the committed appointment on each visit and handle missing records.
- [x] Exclude reserved slots from fresh availability. Verify refresh and direct navigation perform no writes.

## Phase 07 - Recover from competition

- [x] Handle a stale choice and a database uniqueness conflict with the same recovery path. Clear the selection and reload availability. Keep unrelated database errors distinct.
- [x] Exercise concurrent requests against one isolated SQLite file and check the losing request can recover.

## Phase 08 - Automate the journey

- [x] Extend tests/booking.spec.ts from keyboard navigation through selection, submission and confirmation reload. Retain home, direct navigation, Back and responsive checks.
- [x] Isolate fresh seeds across viewport runs, document the test commands and record results for the [final checklist](validation.md#final-automated-checklist).
