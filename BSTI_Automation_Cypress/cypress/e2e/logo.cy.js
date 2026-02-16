describe('BSTI About Menu and Logo Navigation Test', () => {

  it('Should open About page, go home by logo and scroll down & up', () => {

    // Step 1: Open BSTI site
    cy.visit('https://bsti.orangebd.com/')
    cy.viewport(1366, 768)
    cy.wait(5000)

    // Step 2: Click About menu
    cy.contains('About', { timeout: 10000 })
      .should('be.visible')
      .click()

    cy.wait(3000)

    // Step 3: Click BSTI logo
    cy.get('a, img')
      .filter('[href="/"], [alt*="BSTI"], [src*="logo"]')
      .first()
      .should('be.visible')
      .click()

    // Step 4: Verify home page loaded
    cy.url().should('eq', 'https://bsti.orangebd.com/')

    cy.wait(2000)

    // Step 5: Scroll down to bottom
    cy.scrollTo('bottom', { duration: 2000 })

    cy.wait(2000)

    // Step 6: Scroll back to top
    cy.scrollTo('top', { duration: 2000 })
  })
})
