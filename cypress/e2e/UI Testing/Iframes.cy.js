import 'cypress-iframe' // ✅ Import the iframe plugin

describe('IFrame Suite', () => {

  it('IFrame Test', () => {

    // Visit local HTML file (make sure it's accessible to Cypress server)
    cy.visit('./iframesdemo.html');

    // ✅ Load the iframe using its ID or name
    // cy.frameLoaded('[name="myframe"]'); // if using frame name
    cy.frameLoaded('#buttonframe'); // if using frame ID

    // ✅ Access the iframe and click a link/button inside it
    cy.iframe().contains('Downloads').click();

  });

});
