// End-to-end test: real browser, real frontend, real backend
it("user can add a todo", () => {
  cy.visit("/");
  cy.get("input").type("Study JS");
  cy.contains("Add").click();
  cy.contains("Study JS").should("exist");
});
