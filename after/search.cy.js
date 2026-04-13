describe("Search flow (Cypress)", () => {
  beforeEach(() => {
    cy.visit("/search");
  });

  it("should return results for a valid search term", () => {
    cy.get('input[name="q"]').type("automation");
    cy.get('button[type="submit"]').click();

    // Cypress auto-retries .should() until it passes or times out.
    // No explicit wait needed — the assertion keeps re-querying the DOM.
    cy.get('[data-testid="search-result"]')
      .should("have.length.greaterThan", 0);
  });

  it("should show an empty state for no results", () => {
    cy.get('input[name="q"]').type("xyznonexistent12345");
    cy.get('button[type="submit"]').click();

    cy.get('[data-testid="no-results"]')
      .should("be.visible")
      .and("contain.text", "No results");
  });
});
