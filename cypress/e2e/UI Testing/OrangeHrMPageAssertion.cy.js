describe('OrangeHRM Login Page Assertions', () => {

  const baseUrl = 'https://opensource-demo.orangehrmlive.com/';

  beforeEach(() => {
    cy.visit(baseUrl);
  });

  it('should show error message on invalid login', () => {
    // Check page title
    cy.title().should('include', 'OrangeHRM');

    // Assert username and password fields are visible
    cy.get('input[name="username"]').should('be.visible');
    cy.get('input[name="password"]').should('be.visible');

    // Enter invalid credentials
    cy.get('input[name="username"]').type('wronguser');
    cy.get('input[name="password"]').type('wrongpass');
    cy.get('button[type="submit"]').click();

    // Assert error message appears
    cy.get('.oxd-alert-content-text')
      .should('be.visible')
      .and('contain', 'Invalid credentials');
  });

  it('should login successfully with valid credentials', () => {
    // Enter valid login credentials
    cy.get('input[name="username"]').type('Admin');
    cy.get('input[name="password"]').type('admin123');
    cy.get('button[type="submit"]').click();

    // Assert URL contains /dashboard
    cy.url().should('include', '/dashboard');

    // Assert that dashboard heading is visible
    cy.get('h6').should('contain', 'Dashboard');
  });

});
