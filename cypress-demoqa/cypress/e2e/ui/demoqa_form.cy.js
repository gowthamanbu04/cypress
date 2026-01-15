describe('DemoQA Practice Form - UI Automation', () => {
  beforeEach(() => {
    cy.visit('/automation-practice-form');
  });

  it('should submit form with dynamic data', () => {
    cy.fixture('testData').then((data) => {
      cy.fillText('#firstName', data.firstName);
      cy.fillText('#lastName', data.lastName);
      cy.fillText('#userEmail', data.email);
      cy.get('label[for="gender-radio-1"]').click();
      cy.fillText('#userNumber', data.mobile);
      cy.get('#currentAddress').type(data.address);
      cy.get('#submit').click({ force: true });

      cy.get('.modal-content').should('be.visible');
      cy.contains(data.firstName);
      cy.contains(data.email);
    });
  });
});