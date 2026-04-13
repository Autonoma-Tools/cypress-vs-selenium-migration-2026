describe("Checkout flow (Cypress)", () => {
  beforeEach(() => {
    // Stub the POST /api/orders endpoint — no WireMock needed.
    // cy.intercept() runs inside the browser, giving you full
    // control over network responses without external infrastructure.
    cy.intercept("POST", "/api/orders", {
      statusCode: 201,
      body: {
        orderId: "ORD-1234",
        status: "confirmed",
        total: 59.99,
      },
    }).as("placeOrder");
  });

  it("should complete a multi-step checkout", () => {
    // Step 1 — Add a product to the cart
    cy.visit("/products/widget-pro");
    cy.get('[data-testid="add-to-cart"]').click();
    cy.get('[data-testid="cart-count"]').should("exist");

    // Step 2 — Navigate to cart and start checkout
    cy.visit("/cart");
    cy.get('[data-testid="checkout-button"]').click();

    // Step 3 — Fill in shipping details
    cy.get('input[name="fullName"]').type("Jane Doe");
    cy.get('input[name="address"]').type("123 Main St");
    cy.get('input[name="city"]').type("Portland");
    cy.get('input[name="zip"]').type("97201");
    cy.get('[data-testid="continue-to-payment"]').click();

    // Step 4 — Fill in payment details and place the order
    cy.get('input[name="cardNumber"]').type("4111111111111111");
    cy.get('input[name="expiry"]').type("12/28");
    cy.get('input[name="cvv"]').type("123");
    cy.get('[data-testid="place-order"]').click();

    // Wait for the stubbed request to complete
    cy.wait("@placeOrder");

    // Step 5 — Verify confirmation page
    cy.get('[data-testid="order-confirmation"]')
      .should("contain.text", "ORD-1234");
    cy.get('[data-testid="order-total"]')
      .should("contain.text", "59.99");
  });
});
