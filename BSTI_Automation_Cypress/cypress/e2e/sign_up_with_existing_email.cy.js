describe('BSTI Sign Up - Existing Email', () => {

  beforeEach(() => {
    cy.viewport(1366, 768) // Desktop viewport
    cy.visit('https://bsti.orangebd.com/')
    cy.wait(5000)
  })

  it('Should show error when email already exists', () => {

    // Step 1: Click Sign Up on main site
    cy.contains('button', 'Sign Up', { timeout: 10000 })
      .should('be.visible')
      .click()

    // Step 2: Handle cross-origin signup page
    cy.origin('https://bsti-oauth.orangebd.com', () => {

      // Verify Sign Up page loaded
      cy.contains('Sign up for new account', { timeout: 10000 })
        .should('be.visible')

      // Fill input fields
      cy.get('#firstname').type('Md', { delay: 200 })
      cy.get('#lastname').type('Sumon', { delay: 200 })
      cy.get('#phone').type('01784849933', { delay: 200 })
      cy.get('#email').type('sumon@gmail.com', { delay: 200 }) // Existing email

      // Submit the form
      cy.get('button[type="submit"]')
        .contains('Sign Up')
        .click()

      // Assert error message for existing email
      cy.contains('The email has already been taken.', { timeout: 10000 })
        .should('be.visible')

    }) // end cy.origin

  }) // end it

}) // end describe
