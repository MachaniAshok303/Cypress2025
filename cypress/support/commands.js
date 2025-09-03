/// <reference types="cypress" />

// Custom iframe helper (example)
Cypress.Commands.add('getIframe', (iframe) => {
  return cy.get(iframe)
    .its('0.contentDocument.body')
    .should('be.visible')
    .then(cy.wrap);
});

// Add more custom commands below...
/// <reference types="cypress" />

Cypress.Commands.add('xpath', (xpath) => {
  return cy.document().then((doc) => {
    const iterator = doc.evaluate(
      xpath,
      doc,
      null,
      XPathResult.ORDERED_NODE_ITERATOR_TYPE,
      null
    );
    const elements = [];
    let el = iterator.iterateNext();
    while (el) {
      elements.push(el);
      el = iterator.iterateNext();
    }
    return cy.wrap(elements);
  });
});
