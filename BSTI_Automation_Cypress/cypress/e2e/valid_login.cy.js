describe('BSTI Login Test', () => {
  it('Login with valid email and password', () => {
    cy.visit('https://bsti.orangebd.com/')
    cy.viewport(1366, 768)
    cy.wait(5000);

    // Click Sign In button on main site
    cy.contains('Sign In', { timeout: 10000 })
      .should('be.visible')
      .click()

    // Handle OAuth login on different origin
    cy.origin('https://bsti-oauth.orangebd.com', () => {
      cy.get('input[type="email"]', { timeout: 10000 })
        .should('be.visible')
        .type('plabon@orangebd.com', { delay: 200 })
      cy.get('input[type="password"]')
        .should('be.visible')
        .type('Aranya1234', { delay: 200, log: false })

      cy.contains('button', 'Sign In')
        .should('be.enabled')
        .click()
    })

    // Wait for main site citizen page to load properly
cy.url({ timeout: 30000 }).should('include', '/citizen')

// Ensure page DOM is loaded
cy.get('body', { timeout: 30000 }).should('be.visible')

// Check a unique element on citizen page (update selector if needed)
cy.contains('Citizen', { timeout: 30000 }).should('be.visible')

 // Step 10: Scroll down and scroll up on the form
    cy.scrollTo('bottom', { duration: 3000 })  // scroll down smoothly
    cy.wait(1000)
    cy.scrollTo('top', { duration: 3000 })     // scroll back up



  })
})