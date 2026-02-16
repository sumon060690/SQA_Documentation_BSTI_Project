describe('BSTI Login Test', () => {
  it('Login with invalid email and password', () => {
    // Visit the site
    cy.visit('https://bsti.orangebd.com/')
    cy.viewport(1366, 768)
    cy.wait(5000)

    // Click Sign In button on main site
    cy.contains('Sign In', { timeout: 10000 })
      .should('be.visible')
      .click()

    // Handle OAuth login on different origin
    cy.origin('https://bsti-oauth.orangebd.com', () => {
      cy.get('input[type="email"]', { timeout: 10000 })
        .should('be.visible')
        .type('labon@orangebd.com', { delay: 200 })
      cy.get('input[type="password"]')
        .should('be.visible')
        .type('Aranya123', { delay: 200, log: false })

      cy.contains('button', 'Sign In')
        .should('be.enabled')
        .click()

      // Assertion: Check for "Signin failed" error message
      cy.contains('Signin failed', { timeout: 10000 })
        .should('be.visible')
    })
  })
})
