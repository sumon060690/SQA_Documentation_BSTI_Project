describe('BSTI Sign Up Navigation - Last Name Empty', () => {

  beforeEach(() => {
    cy.viewport(1366, 768) // Desktop viewport
    cy.visit('https://bsti.orangebd.com/')
    cy.wait(5000);
  })

  it('Sign Up with empty Last Name should show validation', () => {

    // Step 1: Click Sign Up on main site
    cy.contains('button', 'Sign Up', { timeout: 10000 })
      .should('be.visible')
      .click()

    // Step 2: Handle cross-origin signup page
    cy.origin('https://bsti-oauth.orangebd.com', () => {

      // Verify Sign Up page loaded
      cy.contains('Sign up for new account', { timeout: 10000 })
        .should('be.visible')

      // Fill First Name
      cy.get('#firstname')
        .type('Md', { delay: 200 })
        .should('have.value', 'Md')

      // Leave Last Name empty
      cy.get('#lastname')
        .should('have.value', '') // ensure field is empty

      // Fill other input fields
      cy.get('#phone')
        .type('01784849933', { delay: 200 })
        .should('have.value', '01784849933')

      cy.get('#email')
        .type('sumon@gmail.com', { delay: 200 })
        .should('have.value', 'sumon@gmail.com')

      // Try to submit form
      cy.get('button[type="submit"]')
        .contains('Sign Up')
        .click()
      
      // Assert HTML5 validation message for empty Last Name
      cy.get('#lastname')
        .then(($input) => {
          expect($input[0].validationMessage).to.eq('Please fill in this field.')
        });

    }) // end cy.origin

  }) // end it

}) // end describe
