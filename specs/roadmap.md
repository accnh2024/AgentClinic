# AgentClinic roadmap

Work in order. Each row is one phase with an observable completion check. Use fictional local data for the first booking journey.

## First working booking

| Phase | Change | Completion check |
| --- | --- | --- |
| 01 | Scaffold the TypeScript app and landing page. | The page loads locally and links to booking. |
| 02 | Set up Prisma and SQLite. | A fresh migration and seed create one sample agent. |
| 03 | Add one ailment and a matching therapy. | The booking page explains the symptom and therapy goal. |
| 04 | Add sample appointment slots. | The agent can select a future time with a visible time zone. |
| 05 | Save a reservation for the sample agent. | A valid submission creates one booking. Invalid or past slots are rejected. |
| 06 | Show confirmation. | Refreshing shows the saved therapy and time without creating another booking. |
| 07 | Handle competing reservations. | Two requests for one slot produce one booking. The other request gets a new choice. |
| 08 | Automate the booking journey. | A browser test goes from landing page to confirmation on a fresh seed. |

## Agent dashboard

| Phase | Change | Completion check |
| --- | --- | --- |
| 09 | Introduce sign-in and agent and staff roles. | Signed-out visitors cannot open private pages. Agents cannot access staff pages. |
| 10 | Replace the sample booking identity with the signed-in agent. | A second agent cannot read the first agent's confirmation. |
| 11 | List upcoming appointments. | The agent sees only their bookings or a link to book their first visit. |
| 12 | Add a symptom note to booking. | The agent can review the saved note alongside the appointment. |

## Staff dashboard and follow-up

| Phase | Change | Completion check |
| --- | --- | --- |
| 13 | Show the staff schedule. | Staff see upcoming bookings in time order. |
| 14 | Add appointment details. | Staff can open a visit and read the symptom note and selected therapy. |
| 15 | Record an assessment. | Staff can save observations separately from a suspected cause. |
| 16 | Share a therapy plan. | The agent sees the recommended change and how to measure improvement. |
| 17 | Record follow-up results. | Both dashboards show the original symptom and the observed outcome. |

## Release checks

| Phase | Change | Completion check |
| --- | --- | --- |
| 18 | Review usability across browsers. | Booking and dashboard tasks work by keyboard on narrow and wide layouts. |
| 19 | Verify deployment with sample data. | The chosen production environment passes migration, booking, and access tests before real data is introduced. |
