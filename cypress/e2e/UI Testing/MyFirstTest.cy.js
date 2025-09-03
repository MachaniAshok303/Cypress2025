describe(('suite'),()=>
{
    it ('First Test launch',()=>
    {
        cy.visit('https://nodejs.org/en/download/');
        //cy.title().should('eq','');
        cy.title().should('eq','Node.js — Download Node.js®');
        //cy.title().should('eq','nodejs');
    })
})