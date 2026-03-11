import { test, expect } from "@playwright/test";

import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

test.describe("Job Description Insight – Full User Flow", () => {
  test("landing page renders correctly with SEO tags", async ({ page }) => {
    await page.goto(BASE_URL + "/");

    // Title
    await expect(page).toHaveTitle(/Job Insight/i);

    // Meta description
    const metaDesc = page.locator('meta[name="description"]');
    await expect(metaDesc).toHaveAttribute("content", /analyze/i);

    // OG tags
    const ogTitle = page.locator('meta[property="og:title"]');
    await expect(ogTitle).toHaveAttribute("content", /.+/);

    // JSON-LD
    const jsonLd = page.locator('script[type="application/ld+json"]');
    await expect(jsonLd).toHaveCount(1);

    // CTA visible
    const cta = page.getByTestId("hero-cta");
    await expect(cta).toBeVisible();
    await expect(cta).toHaveText(/Try the app/i);
  });

  test("navigates from landing page to app via CTA", async ({ page }) => {
    await page.goto(BASE_URL + "/");

    await page.getByTestId("hero-cta").click();

    await expect(page).toHaveURL(/\/app/);
    await expect(
      page.getByRole("heading", { name: /Analyze a Job Description/i }),
    ).toBeVisible();
  });

  test("app page is noindex", async ({ page }) => {
    await page.goto(BASE_URL + "/app");
    const robots = page.locator('meta[name="robots"]');
    await expect(robots).toHaveAttribute("content", /noindex/i);
  });

  test("submits job description and displays results", async ({ page }) => {
    await page.goto(BASE_URL + "/app");

    // Fill in the job description textarea
    const jobDescription =
      "We are looking for a senior frontend engineer with React experience.";
    const jobDescField = page.getByRole("textbox", { name: "Job Description" });
    await jobDescField.fill(jobDescription);

    // Select seniority
    const senioritySelect = page.getByLabel("Seniority");
    await senioritySelect.selectOption("senior");

    // Submit the form
    const submitButton = page.getByRole("button", { name: /analyze/i });
    await submitButton.click();

    // Wait for results panel to appear
    const resultsPanel = page.getByLabel("Analysis results");
    await expect(resultsPanel).toBeVisible();

    // Check that some key stats exist
    await expect(resultsPanel.getByText(/Word Count/i)).toBeVisible();
    await expect(resultsPanel.getByText(/Reading Time/i)).toBeVisible();
    await expect(resultsPanel.getByText(/Suggested Title/i)).toBeVisible();
  });

  test("shows error when job description is too short", async ({ page }) => {
    await page.goto(BASE_URL + "/app");

    const shortDescription = "Too short";
    const jobDescField = page.getByRole("textbox", { name: "Job Description" });

    await jobDescField.fill(shortDescription);
    await jobDescField.blur();

    await page.getByRole("button", { name: /analyze/i }).click();

    const error = page.getByText(
      /Job description must be at least \d+ characters/i,
    );
    await expect(error).toBeVisible();
  });
});
