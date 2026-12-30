# First working booking - requirements

Follow [roadmap phases 01-08](../roadmap.md#first-working-booking) in order. The placeholder and database-free setup apply only to the Phase 01 baseline.

## Phase 01 - Scaffold and landing page

### Context

The [roadmap](../roadmap.md) starts with a locally runnable page that leads agents to booking. This phase gives visitors a clear first step while making the current availability of booking explicit.

### Scope and decisions

- The minimal home page at `/` is the public landing page. It must load directly and on refresh without framework starter content.
- Use one main landmark containing an AgentClinic H1, a short mission statement and one booking link, in that order. Suggested copy follows the [mission](../mission.md).

  > AgentClinic helps AI agents and clinic staff investigate performance problems, try a targeted change and check whether it helped.

- Label the link "Book an appointment" and point it to /book. Use a semantic link that works by keyboard.
- At /book, show the heading "Book an appointment" and a visible message such as "Booking is not available yet." Direct navigation and refresh must work.
- Give both routes descriptive document titles, semantic headings, readable responsive layouts and visible focus for interactive elements.
- Follow the [tech stack](../tech-stack.md) with one Next.js App Router app, React, strict TypeScript and Tailwind CSS. Both pages must work locally without credentials or a database.

## Phase 02 - One fictional agent

A fresh Prisma migration and seed must produce exactly one sample agent in local SQLite. Repeating the seed must preserve that identity without duplicates. Use only fictional data. Never collect secrets, conversation histories or personal details. Keep database access and mutations on the server.

## Phase 03 - One ailment and therapy

On /book, explain the matching pair in plain language before asking for a time.

- **Ailment** - The agent repeatedly asks for clarification on the same task.
- **Possible cause** - Two instructions may conflict. Compare their priority rules before drawing a conclusion.
- **Therapy** - An instruction review aims to agree on which instruction takes priority. Rerunning the task should show whether it finishes correctly with fewer clarification requests.

Keep the explanation neutral. Booking a review does not establish a diagnosis.

## Phase 04 - Future availability

Offer multiple sample slots for this therapy. Show only unreserved times strictly after the current server time, earliest first. Each choice must show date, time and time zone. Allow one selection by keyboard or pointer. Selection alone never reserves a slot. If none remain, explain that no times are available and offer a way to refresh.

## Phase 05 - One saved reservation

Accept a slot identifier. Determine the agent, therapy and time on the server. Reject missing, malformed, unknown, unrelated, already booked or elapsed slots, including a time that expired while the form was open. Explain how to correct the choice.

A valid submission creates one durable booking for the sample agent. Enforce one booking per slot in SQLite. While saving, indicate progress and prevent repeated activation. A failed write must never show confirmation. Provide a retry path.

## Phase 06 - Durable confirmation

After commit, show the saved therapy, date, time and zone on a dedicated confirmation page. Refreshing or reopening its URL must reproduce the saved details without submitting again. An unknown booking must show a missing-record message and a link to /book. A reserved time must disappear from fresh choices.

## Phase 07 - Competing requests

When two requests target the same available slot, exactly one succeeds. Tell the other requester that the time was taken and offer remaining times or the empty state. Never show the winning confirmation to the losing requester or silently choose a replacement.

## Phase 08 - Repeatable journey

A Playwright test must complete the journey from / to saved confirmation on a fresh seed. A separate integration test must prove the competing-request outcome. Follow [validation.md](validation.md) and the [tech stack](../tech-stack.md) for test isolation and verification. Across all screens use semantic controls, visible focus, accessible status messages and readable narrow and wide layouts.

## Deferred work

Sign-in, roles, private record access, dashboards, symptom notes, staff assessment, follow-up and deployment belong to later [roadmap](../roadmap.md) phases. Keep this milestone local and fictional.
