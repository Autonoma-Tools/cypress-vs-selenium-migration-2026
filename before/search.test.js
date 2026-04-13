const { Builder, By, until } = require("selenium-webdriver");
require("chromedriver");
const assert = require("assert");

describe("Search flow (Selenium)", function () {
  this.timeout(30_000);
  let driver;

  before(async function () {
    driver = await new Builder().forBrowser("chrome").build();
  });

  after(async function () {
    if (driver) {
      await driver.quit();
    }
  });

  it("should return results for a valid search term", async function () {
    await driver.get("http://localhost:3000/search");

    const searchInput = await driver.wait(
      until.elementLocated(By.css('input[name="q"]')),
      5000
    );
    await searchInput.sendKeys("automation");

    const searchButton = await driver.findElement(
      By.css('button[type="submit"]')
    );
    await searchButton.click();

    // Results load asynchronously — we must wait for at least one result
    // to appear. Without this explicit wait the assertion fires before
    // the DOM updates, producing a flaky "0 results" failure.
    await driver.wait(
      until.elementLocated(By.css('[data-testid="search-result"]')),
      10_000
    );

    const results = await driver.findElements(
      By.css('[data-testid="search-result"]')
    );
    assert.ok(
      results.length > 0,
      `Expected at least one result, got ${results.length}`
    );
  });

  it("should show an empty state for no results", async function () {
    await driver.get("http://localhost:3000/search");

    const searchInput = await driver.wait(
      until.elementLocated(By.css('input[name="q"]')),
      5000
    );
    await searchInput.sendKeys("xyznonexistent12345");

    const searchButton = await driver.findElement(
      By.css('button[type="submit"]')
    );
    await searchButton.click();

    // Wait for the empty-state element to appear
    const emptyState = await driver.wait(
      until.elementLocated(By.css('[data-testid="no-results"]')),
      10_000
    );
    const text = await emptyState.getText();
    assert.ok(
      text.includes("No results"),
      `Expected "No results" message, got "${text}"`
    );
  });
});
