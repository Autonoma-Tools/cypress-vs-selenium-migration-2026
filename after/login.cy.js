describe("Login flow (Cypress)", () => {
  beforeEach(() => {
    cy.visit("/login");
  });

  it("should log in with valid credentials", () => {
    // Cypress auto-retries locating elements — no explicit waits needed
    cy.get('input[name="email"]').type("user@example.com");
    cy.get('input[name="password"]').type("securePassword123");
    cy.get('button[type="submit"]').click();

    // Cypress retries the assertion until it passes or times out
    cy.get("h1").should("have.text", "Dashboard");
    cy.url().should("include", "/dashboard");
  });

  it("should show an error for invalid credentials", () => {
    cy.get('input[name="email"]').type("wrong@example.com");
    cy.get('input[name="password"]').type("badPassword");
    cy.get('button[type="submit"]').click();

    cy.get('[data-testid="login-error"]')
      .should("be.visible")
      .and("contain.text", "Invalid");
  });
});
