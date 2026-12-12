import { expect, test } from "@playwright/test";

function dateAfterDays(days: number) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

test("creates a task in the browser and persists edits", async ({ page }) => {
  const failedResponses: string[] = [];
  page.on("response", (response) => {
    if (response.status() >= 400) failedResponses.push(`${response.status()} ${response.url()}`);
  });
  const originalTitle = "Playwright browser E2E task";
  const updatedTitle = "Playwright browser E2E task saved";
  const originalDescription = "Created through the task form.";
  const updatedDescription = "Edited through the task form and saved.";

  await page.goto("/");
  await expect(page).toHaveTitle("My Tasks");
  await page.getByRole("button", { name: "Tasks", exact: true }).click();
  await page.getByRole("button", { name: "New task", exact: true }).click();
  await expect(page.locator("#taskDialog")).toBeVisible();

  await page.locator("#title").fill(originalTitle);
  await page.locator("#description").fill(originalDescription);
  await page.locator("#taskTags").fill("browser-e2e");
  await page.locator("#taskTags").press("Enter");
  await page.locator("#taskDue").fill(dateAfterDays(1));
  await page.locator("#taskDueTime").fill("14:30");
  await page.locator("#taskPriority").selectOption("high");
  await page.getByRole("button", { name: "Save", exact: true }).click();

  const createdTask = page.getByRole("button", {
    name: `Edit task: ${originalTitle}`,
    exact: true,
  });
  await expect(createdTask).toBeVisible();
  await expect(page.getByText(originalDescription, { exact: true })).toBeVisible();

  await createdTask.click();
  await expect(page.getByRole("heading", { name: "Edit task", exact: true })).toBeVisible();
  await page.locator("#title").fill(updatedTitle);
  await page.locator("#description").fill(updatedDescription);
  await page.locator("#taskTags").fill("browser-e2e, saved");
  await page.locator("#taskDueTime").fill("15:45");
  await page.locator("#taskPriority").selectOption("low");
  await page.getByRole("button", { name: "Save", exact: true }).click();

  const savedTask = page.getByRole("button", {
    name: `Edit task: ${updatedTitle}`,
    exact: true,
  });
  await expect(savedTask).toBeVisible();
  await expect(page.getByText(updatedDescription, { exact: true })).toBeVisible();
  await expect(page.getByText("15:45", { exact: true })).toBeVisible();

  await page.getByRole("button", { name: "Refresh current view" }).click();
  await expect(savedTask).toBeVisible();
  await expect(page.getByText(updatedDescription, { exact: true })).toBeVisible();
  expect(failedResponses).toEqual([]);
});
