import { expect, test } from "@playwright/test";

test("visitors can reach the booking placeholder by keyboard", async ({ page }) => {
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
    await expect(main.getByText("Booking is not available yet.")).toBeVisible();
    await expect(page.locator("form")).toHaveCount(0);
    await expect(main).not.toContainText(/confirmed|saved|reserved/i);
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
  expect(errors).toEqual([]);
});
