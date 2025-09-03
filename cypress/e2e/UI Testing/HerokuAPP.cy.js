describe('HerokuAPP',()=>
{
    const baseURL='https://devcenter.heroku.com/';
    it('pageURL',()=>
    {
        cy.visit('https://devcenter.heroku.com/')
        cy.get('header').should('be.visible' )
        cy.log('header')
        //cy.title()
        //cy.request(baseURL).its('status').should('eq',200)
       // cy.contains('Learn about building, deploying, and managing your apps on Heroku.').should('be.visible')
    cy.get("[title='Node.js']").should('contain', 'Node.js');
   /* cy.title().should('include', 'Heroku');
    cy.request(baseURL).its('status').should('eq', 200);
    cy.location('hostname').should('eq', 'devcenter.heroku.com');*/
    cy.url().then((url)=>
    {

        expect(url).to.eq("https://devcenter.heroku.com/");
    }
    )
        cy.get('header').should('be.visible')
        cy.get('class="getting-started has-dropdown"').click();
        
    })
})
