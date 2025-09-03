describe('Iframes', () => {
  it('IframeMethod_Approach1', () => {

    // Visit the page
    cy.visit("https://the-internet.herokuapp.com/iframe");

    // Access and interact with the iframe body
    cy.get('.tox-edit-area__iframe')
      .its('0.contentDocument.body')
      .should('be.visible')
      .then(cy.wrap)
      .clear()
      .type('Welcome {ctrl+a}');

    // Click the Bold button
    cy.get("[aria-label='Bold']").click();
    // back to Iframe
    cy.get('h3').should('contain', 'An iFrame');

  });

    it('IframeMethod_Approach2', () => {

    // Visit the page
    cy.visit("https://the-internet.herokuapp.com/iframe");

    // Access and interact with the iframe body
    cy.getIframe('.tox-edit-area__iframe').then(cy.wrap).clear().type('Welcome {ctrl+a}');

    // Click the Bold button
    cy.get("[aria-label='Bold']").click();
    // back to Iframe
    cy.get('h3').should('contain', 'An iFrame');
    });

    it('IframeMethod_Cypress-iframe Plugin_Approach3', () => {

    // Visit the page
    cy.visit("https://the-internet.herokuapp.com/iframe");

    // Access and interact with the iframe body
    cy.frameLoaded('.tox-edit-area__iframe');
    cy.get('.tox-edit-area__iframe').clear.type('Ashok');

    // Click the Bold button
    cy.get("[aria-label='Bold']").click();
    // back to Iframe
    cy.get('h3').should('contain', 'An iFrame');
    });



});
