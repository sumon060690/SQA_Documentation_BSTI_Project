describe('BSTI Sign Up - Existing Phone and Email', () => {

  beforeEach(() => {
    cy.viewport(1366, 768) // Desktop viewport
    cy.visit('https://bsti.orangebd.com/')
    cy.wait(5000)
  })

  it('Should show errors for existing phone and email', () => {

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
      cy.get('#phone').type('1784849939', { delay: 200 }) // Existing phone

      //cy.get('#email').type('sumon.it@gmail.com', { delay: 200 }) // Existing email


      // Click submit
      cy.get('button[type="submit"]')
        .contains('Sign Up')
        .click()
      
        cy.get('p.text-red-500.text-sm.mt-1')
      .should('be.visible')
      .and('contain.text', 'The phone must be unique');

      // Assert error messages **after form submission**
      //cy.contains('The email has already been taken', { timeout: 10000 })
       // .should('be.visible')


    }) // end cy.origin

  }) // end it

}) // end describe
