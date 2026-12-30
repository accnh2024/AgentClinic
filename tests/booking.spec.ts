import { expect, test } from "@playwright/test";

import { PrismaClient } from "@prisma/client";
import { execFileSync } from "node:child_process";

const db = new PrismaClient({ datasourceUrl: "file:./playwright.db" });
const seed = () => execFileSync(process.execPath, ["prisma/seed.mjs"], {
  env: { ...process.env, DATABASE_URL: "file:./playwright.db" },
});

test.beforeEach(async () => {
  await db.booking.deleteMany();
  await db.slot.deleteMany();
  await db.agent.deleteMany();
  seed();
  const agents = await db.agent.findMany();
  expect(agents).toHaveLength(1);
  seed();
  expect(await db.agent.findMany()).toEqual(agents);
  await db.slot.create({ data: { therapyId: "review", startsAt: new Date(0) } });
});

test.afterAll(async () => { await db.$disconnect(); });

test("visitors can book by keyboard", async ({ page }) => {
  const errors: Error[] = [];
  page.on("pageerror", error => errors.push(error));
  const main = page.getByRole("main");
  const link = main.getByRole("link", { name: "Book an appointment", exact: true });

  async function checkWidth() {
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }

  async function checkHome() {
    await expect(page).toHaveTitle("AgentClinic | AI agent performance clinic");
    await expect(main).toHaveCount(1);
    await expect(main.getByRole("heading", { name: "AgentClinic", level: 1, exact: true })).toBeVisible();
    await expect(main.getByText(
      "AgentClinic helps AI agents and clinic staff investigate performance problems, try a targeted change and check whether it helped."
    )).toBeVisible();
    await expect(link).toHaveCount(1);
    await expect(link).toHaveAttribute("href", "/book");
    await expect(link).toBeVisible();
    await checkWidth();
  }

  async function checkBooking() {
    await expect(page).toHaveURL(/\/book$/);
    await expect(page).toHaveTitle("Book an appointment | AgentClinic");
    await expect(main.getByRole("heading", { name: "Book an appointment", level: 1 })).toBeVisible();
    await expect(main).toContainText("repeatedly asks for clarification");
    await expect(main).toContainText("Two instructions may conflict");
    await expect(main).toContainText("finishes correctly with fewer clarification requests");
    await expect(main.getByRole("radio")).toHaveCount(4);
    await checkWidth();
  }

  await page.goto("/");
  await checkHome();
  await page.reload();
  await checkHome();
  await page.keyboard.press("Tab");
  await expect(link).toBeFocused();
  await expect(link).toHaveCSS("outline-width", "4px");
  await page.keyboard.press("Enter");
  await checkBooking();
  await page.reload();
  await checkBooking();
  await page.goBack();
  await checkHome();
  await page.goto("/book");
  await checkBooking();
  const radios = main.getByRole("radio");
  const slots = await db.slot.findMany({ where: { startsAt: { gt: new Date() } }, orderBy: { startsAt: "asc" } });
  expect(await radios.evaluateAll(nodes => nodes.map(n => (n as HTMLInputElement).value))).toEqual(slots.map(s => s.id));
  await radios.first().focus();
  await page.keyboard.press("Space");
  await page.keyboard.press("ArrowDown");
  await expect(radios.nth(1)).toBeChecked();
  await expect(page.locator(":checked")).toHaveCount(1);
  expect(await db.booking.count()).toBe(0);
  const label = (await radios.nth(1).locator("..").innerText()).trim();
  expect(label).toContain("11:00 UTC");
  let release!: () => void;
  const gate = new Promise<void>(resolve => { release = resolve; });
  await page.route("**/book/reserve", async route => { await gate; await route.continue(); });
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await expect(main.getByRole("status")).toHaveText("Saving appointment");
  await expect(main.getByRole("button")).toBeDisabled();
  release();
  await expect(page).toHaveURL(/\/book\/confirmed\/.+/);
  const url = page.url();
  for (const visit of [() => page.reload(), () => page.goto(url)]) {
    await visit();
    await expect(main).toContainText("Appointment confirmed");
    await expect(main).toContainText("Instruction review");
    await expect(main).toContainText(label);
    await checkWidth();
    expect(await db.booking.findMany()).toEqual([{ id: url.split("/").pop(), agentId: "sample-agent", slotId: slots[1].id }]);
  }
  await page.goto("/book/confirmed/missing");
  await expect(main).toContainText("Appointment not found");
  await main.getByRole("link").click();
  await expect(radios).toHaveCount(3);
  await expect(main).not.toContainText(label);
  expect(errors).toEqual([]);
});

test("server validation and concurrent requests", async ({ request }) => {
  const post = (id: unknown) => request.post("/book/reserve", { data: JSON.stringify(id) });
  const [past, expired, free] = await db.slot.findMany({ orderBy: { startsAt: "asc" } });
  await db.slot.update({ where: { id: expired.id }, data: { startsAt: new Date() } });
  const other = await db.slot.create({ data: {
    startsAt: free.startsAt,
    therapy: { create: { id: crypto.randomUUID(), name: "Other", goal: "Other",
      ailment: { create: { id: crypto.randomUUID(), observation: "Other", cause: "Other" } } } },
  } });
  for (const id of [null, {}, "bad", crypto.randomUUID(), past.id, expired.id, other.id]) {
    const response = await post(id);
    expect(response.status()).toBe(400);
    expect((await response.json()).error).toContain("Choose");
  }
  expect(await db.booking.count()).toBe(0);
  const results = await Promise.all([post(free.id), post(free.id)]);
  expect(results.map(r => r.status()).sort()).toEqual([201, 409]);
  const loser = await results.find(r => r.status() === 409)!.json();
  expect(loser.id).toBeUndefined();
  expect(loser.slots).toHaveLength(2);
  expect(loser.slots).not.toContainEqual(expect.objectContaining({ id: free.id }));
  expect((await post(free.id)).status()).toBe(409);
  expect(await db.booking.count({ where: { slotId: free.id } })).toBe(1);
});

test("stale sessions recover and failed inserts allow retry", async ({ page, browser }) => {
  const second = await browser.newPage();
  await Promise.all([page.goto("/book"), second.goto("/book")]);
  for (const tab of [page, second]) await tab.getByRole("radio").first().check();
  const confirm = page.getByRole("button", { name: "Confirm appointment" });
  const retry = second.getByRole("button", { name: "Confirm appointment" });
  const alert = second.getByRole("main").getByRole("alert");
  await confirm.click();
  await expect(page.getByRole("heading", { name: "Appointment confirmed" })).toBeVisible();
  await retry.click();
  await expect(alert).toContainText("taken");
  await expect(second.locator(":checked")).toHaveCount(0);
  await second.getByRole("radio").first().check();
  await db.$executeRawUnsafe("CREATE TRIGGER fail BEFORE INSERT ON Booking BEGIN SELECT RAISE(ABORT, 'test'); END");
  try {
    await retry.click();
    await expect(alert).toContainText("try again");
    expect(await db.booking.count()).toBe(1);
  } finally {
    await db.$executeRawUnsafe("DROP TRIGGER fail");
  }
  await retry.click();
  await expect(second.getByRole("heading", { name: "Appointment confirmed" })).toBeVisible();
  const last = await db.slot.findFirstOrThrow({ where: { booking: null, startsAt: { gt: new Date() } } });
  await db.slot.deleteMany({ where: { booking: null, id: { not: last.id } } });
  for (const tab of [page, second]) {
    await tab.goto("/book");
    await tab.getByRole("radio").check();
  }
  await confirm.click();
  await expect(page.getByRole("heading", { name: "Appointment confirmed" })).toBeVisible();
  await retry.click();
  await expect(alert).toContainText("taken");
  await expect(second.getByText(/No times are available/)).toBeVisible();
  await second.getByRole("link", { name: "Refresh times" }).click();
  await expect(second.getByText(/No times are available/)).toBeVisible();
  await second.close();
});
