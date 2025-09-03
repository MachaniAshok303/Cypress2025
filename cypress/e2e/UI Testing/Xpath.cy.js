/// <reference types="cypress" />

describe('XPath Example Test', () => {
  it('Should find element using XPath', () => {
    cy.visit('https://example.com');

    // Use the custom XPath command we added
    cy.xpath('//h1').should('contain.text', 'Example Domain');
  });
});
