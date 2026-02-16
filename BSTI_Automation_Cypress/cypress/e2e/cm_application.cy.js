describe('BSTI Login Test', () => {
  it('CM Licence application Process', () => {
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
        .type('plabon@orangebd.com', { delay: 100 })
      cy.get('input[type="password"]')
        .should('be.visible')
        .type('Aranya1234', { delay: 100, log: false })

      cy.contains('button', 'Sign In')
        .should('be.enabled')
        .click()
         cy.wait(3000);
    })

    // Wait for main site citizen page to load properly
cy.url({ timeout: 30000 }).should('include', '/citizen')

// Ensure page DOM is loaded
cy.get('body', { timeout: 30000 }).should('be.visible')

// Check a unique element on citizen page (update selector if needed)
cy.contains('Citizen', { timeout: 30000 }).should('be.visible')

 // Step 5: Navigate to Services module
    cy.contains('a', 'Services', { timeout: 15000 }).click()
    cy.wait(3000);

    // Step 6: Expand CM Wing
    cy.contains('div', 'Certification Marks (CM) Wing', { timeout: 15000 }).click()
    cy.wait(3000);

    // Step 7: Click on specific service
    cy.contains('div', 'CM License for Scope Product', { timeout: 15000 }).click()
    cy.wait(3000);

    // Step 8: Click Apply button
    cy.contains('button', 'Apply Now', { timeout: 15000 }).click()
    cy.wait(3000);

    // Step 9: Assert form opened
    cy.contains('div', 'General Information', { timeout: 15000 }).should('be.visible')

     // Step 10: Scroll down and scroll up on the form
    cy.scrollTo('bottom', { duration: 3000 })  // scroll down smoothly
    cy.wait(1000)
    cy.scrollTo('top', { duration: 3000 })     // scroll back up


  })
})