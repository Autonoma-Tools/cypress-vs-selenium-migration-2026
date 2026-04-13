const { Builder, By, until } = require("selenium-webdriver");
require("chromedriver");
const assert = require("assert");
const fetch = require("node-fetch");

/**
 * Multi-step checkout flow with network stubbing via WireMock.
 *
 * Before running this test, start a local WireMock instance:
 *   java -jar wiremock-standalone.jar --port 8080
 *
 * The app under test must be configured to proxy /api/* to
 * localhost:8080 (or you can use the WireMock proxy recording mode).
 */
describe("Checkout flow (Selenium + WireMock)", function () {
  this.timeout(60_000);
  let driver;

  before(async function () {
    // Register a WireMock stub that returns a canned order response
    await fetch("http://localhost:8080/__admin/mappings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        request: {
          method: "POST",
          urlPathPattern: "/api/orders",
        },
        response: {
          status: 201,
          headers: { "Content-Type": "application/json" },
          jsonBody: {
            orderId: "ORD-1234",
            status: "confirmed",
            total: 59.99,
          },
        },
      }),
    });

    driver = await new Builder().forBrowser("chrome").build();
  });

  after(async function () {
    // Clean up the WireMock stub
    await fetch("http://localhost:8080/__admin/mappings/reset", {
      method: "POST",
    });

    if (driver) {
      await driver.quit();
    }
  });

  it("should complete a multi-step checkout", async function () {
    // Step 1 — Navigate to the product page and add to cart
    await driver.get("http://localhost:3000/products/widget-pro");

    const addToCartButton = await driver.wait(
      until.elementLocated(By.css('[data-testid="add-to-cart"]')),
      5000
    );
    await addToCartButton.click();

    // Wait for the cart badge to update
    await driver.wait(
      until.elementLocated(By.css('[data-testid="cart-count"]')),
      5000
    );

    // Step 2 — Go to cart and proceed to checkout
    await driver.get("http://localhost:3000/cart");

    const checkoutButton = await driver.wait(
      until.elementLocated(By.css('[data-testid="checkout-button"]')),
      5000
    );
    await checkoutButton.click();

    // Step 3 — Fill in shipping details
    await driver.wait(
      until.elementLocated(By.css('input[name="fullName"]')),
      5000
    );
    await driver.findElement(By.css('input[name="fullName"]')).sendKeys("Jane Doe");
    await driver.findElement(By.css('input[name="address"]')).sendKeys("123 Main St");
    await driver.findElement(By.css('input[name="city"]')).sendKeys("Portland");
    await driver.findElement(By.css('input[name="zip"]')).sendKeys("97201");

    const continueButton = await driver.findElement(
      By.css('[data-testid="continue-to-payment"]')
    );
    await continueButton.click();

    // Step 4 — Fill in payment details and place order
    await driver.wait(
      until.elementLocated(By.css('input[name="cardNumber"]')),
      5000
    );
    await driver.findElement(By.css('input[name="cardNumber"]')).sendKeys("4111111111111111");
    await driver.findElement(By.css('input[name="expiry"]')).sendKeys("12/28");
    await driver.findElement(By.css('input[name="cvv"]')).sendKeys("123");

    const placeOrderButton = await driver.findElement(
      By.css('[data-testid="place-order"]')
    );
    await placeOrderButton.click();

    // Step 5 — Verify the confirmation page (uses the WireMock stub)
    const confirmationHeading = await driver.wait(
      until.elementLocated(By.css('[data-testid="order-confirmation"]')),
      10_000
    );
    const headingText = await confirmationHeading.getText();
    assert.ok(
      headingText.includes("ORD-1234"),
      `Expected order ID ORD-1234, got "${headingText}"`
    );

    const totalElement = await driver.findElement(
      By.css('[data-testid="order-total"]')
    );
    const totalText = await totalElement.getText();
    assert.ok(
      totalText.includes("59.99"),
      `Expected total $59.99, got "${totalText}"`
    );
  });
});
