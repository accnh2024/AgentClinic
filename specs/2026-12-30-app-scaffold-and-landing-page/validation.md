# First working booking - merge checks

Follow [roadmap phases 01-08](../roadmap.md#first-working-booking) in order. The placeholder and database-free setup apply only to the Phase 01 baseline.

## Phase 01 - Scaffold and landing page

### Reproduce locally

1. From a clean checkout, follow the README to install the locked dependencies and browser prerequisites. No secrets, database or seed should be needed.
2. Run the documented type check, lint, automated tests and production build. Each must exit successfully.
3. Start the app with the documented local command. Open the home page at `/` and refresh. Confirm the AgentClinic heading, short mission statement and booking link appear in order with no starter content or runtime errors.

### Required automated browser test

1. Open `/` in a fresh browser context. Verify a descriptive title and exactly one main landmark containing a visible AgentClinic H1 and the mission statement.
2. Within that landmark, locate the link by role and accessible name "Book an appointment". Assert exactly one match with href /book.
3. Activate the link and assert the pathname is /book. Check the booking heading and visible message that booking is unavailable.
4. Reload and verify the placeholder remains visible without a reservation form or confirmation.

### Manual checks

- At narrow and wide widths (for example 375 and 1280 CSS pixels), inspect both pages in a modern browser. Text must wrap without clipping or horizontal scrolling.
- From /, press Tab to reach the booking link. Verify a clear focus indicator and press Enter to open /book. Use browser Back to return to /.
- Open /book directly. Verify the page title distinguishes it from the home page and the message makes clear that booking is unavailable.

## Phase 02 - Migration and seed

Apply committed migrations to an empty test SQLite file using the README instructions. Seed twice. After each run query exactly one fictional agent with the same ID. Confirm the development file is untouched and local database files are ignored.

## Phase 03 - Care explanation

Open /book directly and via the landing link. Verify one seeded ailment and its linked instruction review appear. Check that repeated clarification is the observation, conflicting instructions are a possibility and the goal includes correct completion with fewer questions.

## Phase 04 - Selection

Seed multiple future slots plus an elapsed slot. Verify chronological order, a visible zone for each time and exclusion of elapsed times. Switch choices by keyboard and confirm only one is selected. Verify zero bookings. With no future slots, check the empty message and refresh control.

## Phase 05 - Server validation

Submit one available ID and query one persisted row linked to the sample agent and chosen slot. Check the pending state during a delayed save. Bypass the UI and submit missing, malformed, unknown, unrelated, reserved and past IDs. Advance the test clock to the selected start time before submitting a previously valid choice. Each rejection must explain the problem and leave the row count unchanged. Simulate a failed insert and verify retry is offered without confirmation.

## Phase 06 - Confirmation

Compare the displayed therapy, date, time and zone with the saved record. Reload and reopen the URL directly. Verify the same ID and unchanged count. Revisit /book and check that the time is gone. An unknown ID must lead to a clear message and a working return link.

## Phase 07 - Recovery

Open the same slot in two sessions. Save in one and submit the stale choice in the other. Verify the second session sees the conflict and can explicitly book a different time. Repeat with the last available slot and verify the empty state. Also run the concurrent integration test below.

## Phase 08 - Browser coverage

Run the journey at 375 and 1280 CSS pixels. Check keyboard focus, readable wrapping, announced errors and status changes, and no horizontal scrolling or runtime errors. Retain Phase 01 navigation coverage as the placeholder assertions are retired.

## Final automated checklist

- [x] Install with `npm ci` and follow the README for browser setup. Use a freshly migrated and seeded test database per run. Serialize runs sharing a server and reset only the test database between them.
- [x] **Playwright** - Run `npm test`. From /, activate the booking link by keyboard, verify the care description, choose a future time, submit and compare confirmation with the selection. Reload and assert exactly one matching database row.
- [x] **Concurrency integration** - Start two independent server requests together against one free slot in the same test database. Assert one success, one recoverable conflict and exactly one row for the slot. Verify the loser receives updated choices without the taken slot.
- [x] Run the documented server validation tests, `npm run typecheck`, `npm run lint` and `npm run build`. Require all checks to pass. Prepare results for the pull request.

### Local results on Windows, 2026-12-30

Node 26.15.1, Prisma 6.19.3 and headless Chromium. Clean install and browser
setup completed. The development migration and two seeds produced one sample
agent and four slots. Type checking, lint and production build passed.
`npm test -- --reporter=list` passed all six checks at 375 and 1280 CSS pixels.
Concurrent POSTs produced one 201 and one 409. The retry and last-slot cases
passed in separate browser sessions. Posting these results remains open in the plan.
