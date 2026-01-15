Cypress.Commands.add('fillText', (selector, value) => {
  cy.get(selector).should('be.visible').clear().type(value);
});