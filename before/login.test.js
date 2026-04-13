const { Builder, By, until } = require("selenium-webdriver");
require("chromedriver");
const assert = require("assert");

describe("Login flow (Selenium)", function () {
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

  it("should log in with valid credentials", async function () {
    await driver.get("http://localhost:3000/login");

    // Wait for the email input to be present in the DOM
    const emailInput = await driver.wait(
      until.elementLocated(By.css('input[name="email"]')),
      5000
    );
    await emailInput.sendKeys("user@example.com");

    const passwordInput = await driver.findElement(
      By.css('input[name="password"]')
    );
    await passwordInput.sendKeys("securePassword123");

    const submitButton = await driver.findElement(
      By.css('button[type="submit"]')
    );
    await submitButton.click();

    // Explicit wait for the dashboard heading to appear after redirect
    const heading = await driver.wait(
      until.elementLocated(By.css("h1")),
      10_000
    );
    const text = await heading.getText();
    assert.strictEqual(text, "Dashboard");

    // Verify the URL changed to /dashboard
    const currentUrl = await driver.getCurrentUrl();
    assert.ok(
      currentUrl.includes("/dashboard"),
      `Expected URL to contain /dashboard, got ${currentUrl}`
    );
  });

  it("should show an error for invalid credentials", async function () {
    await driver.get("http://localhost:3000/login");

    const emailInput = await driver.wait(
      until.elementLocated(By.css('input[name="email"]')),
      5000
    );
    await emailInput.sendKeys("wrong@example.com");

    const passwordInput = await driver.findElement(
      By.css('input[name="password"]')
    );
    await passwordInput.sendKeys("badPassword");

    const submitButton = await driver.findElement(
      By.css('button[type="submit"]')
    );
    await submitButton.click();

    // Wait for the error message to appear
    const errorMessage = await driver.wait(
      until.elementLocated(By.css('[data-testid="login-error"]')),
      5000
    );
    const errorText = await errorMessage.getText();
    assert.ok(
      errorText.includes("Invalid"),
      `Expected error to contain "Invalid", got "${errorText}"`
    );
  });
});
