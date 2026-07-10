import { test, expect } from "@playwright/test";

test("varnamala page loads without errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (err) => errors.push(err.message));
  page.on("requestfailed", (req) =>
    errors.push(`FAILED: ${req.url()} — ${req.failure()?.errorText}`)
  );

  await page.goto("http://localhost:3000/varnamala");
  await page.waitForLoadState("networkidle");

  expect(errors, `Page errors:\n${errors.join("\n")}`).toHaveLength(0);
  await expect(page.locator("h1")).toContainText("वर्णमाला");
});

test("practice page loads directly without errors", async ({ page }) => {
  const errors: string[] = [];
  const failedRequests: string[] = [];
  page.on("pageerror", (err) => errors.push(err.message));
  page.on("requestfailed", (req) =>
    failedRequests.push(`${req.url()} — ${req.failure()?.errorText}`)
  );
  page.on("response", (res) => {
    if (res.status() >= 400) {
      failedRequests.push(`HTTP ${res.status()}: ${res.url()}`);
    }
  });

  await page.goto("http://localhost:3000/practice/ka");
  await page.waitForLoadState("networkidle");

  console.log("URL after navigation:", page.url());
  if (errors.length) console.log("Page errors:", errors);
  if (failedRequests.length) console.log("Failed requests:", failedRequests);

  expect(errors, `Page errors:\n${errors.join("\n")}`).toHaveLength(0);
  expect(failedRequests, `Failed requests:\n${failedRequests.join("\n")}`).toHaveLength(0);
});

test("clicking a letter navigates to practice sheet", async ({ page }) => {
  const errors: string[] = [];
  const consoleLogs: string[] = [];
  const failedRequests: string[] = [];

  page.on("pageerror", (err) => errors.push(err.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleLogs.push(`[console.error] ${msg.text()}`);
  });
  page.on("requestfailed", (req) => {
    // Ignore RSC prefetch aborts — these happen when navigation cancels an in-flight prefetch
    if (!req.url().includes("_rsc=")) {
      failedRequests.push(`${req.url()} — ${req.failure()?.errorText}`);
    }
  });

  await page.goto("http://localhost:3000/varnamala");
  await page.waitForLoadState("networkidle");

  // Find the first practice link
  const firstLink = page.locator("a[href*='/practice/']").first();
  const href = await firstLink.getAttribute("href");
  const box = await firstLink.boundingBox();
  console.log("Link href:", href);
  console.log("Link bounding box:", JSON.stringify(box));

  // Take screenshot before click
  await page.screenshot({ path: "e2e/before-click.png" });

  await firstLink.click();

  // Wait for any navigation
  await page.waitForTimeout(3000);

  console.log("URL after click:", page.url());
  if (errors.length) console.log("Page errors:", errors);
  if (consoleLogs.length) console.log("Console errors:", consoleLogs);
  if (failedRequests.length) console.log("Failed requests:", failedRequests);

  await page.screenshot({ path: "e2e/after-click.png" });

  expect(page.url()).toContain("/practice/");
});
