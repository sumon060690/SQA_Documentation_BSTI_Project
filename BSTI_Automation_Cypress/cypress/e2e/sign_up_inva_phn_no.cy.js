describe('BSTI Sign Up Navigation', () => {

  beforeEach(() => {
    cy.viewport(1366, 768) // Desktop viewport
    cy.visit('https://bsti.orangebd.com/')
     cy.wait(5000);
  })

  it('Sign Up Process with all Valid input', () => {

    // Step 1: Click Sign Up on main site
    cy.contains('button', 'Sign Up', { timeout: 10000 })
      .should('be.visible')
      .click()

    // Step 2: Handle cross-origin signup page
    cy.origin('https://bsti-oauth.orangebd.com', () => {

      // Verify Sign Up page loaded
      cy.contains('Sign up for new account', { timeout: 10000 })
        .should('be.visible')

      // Fill input fields slowly
      cy.get('#firstname')
        .type('Md', { delay: 200 })
        .should('have.value', 'Md')

      cy.get('#lastname')
        .type('Sumon', { delay: 200 })
        .should('have.value', 'Sumon')

      cy.get('#phone')
        .type('0173abc$#@', { delay: 200 })
        .should('have.value', '0173abc$#@')

         cy.contains('Invalid mobile number')
      .should('be.visible')


      cy.get('#email')
        .type('sumon@gmail.com', { delay: 200 })
        .should('have.value', 'sumon@gmail.com')

      cy.get('button[type="submit"]')     
      .contains('Sign Up')              
      .should('be.visible')             
      .click();                        

    }) // end cy.origin

  }) // end it

}) // end describe
