describe('BSTI About Page to Home Icon Navigation & Scroll Test', () => {

  it('Should navigate using Home icon and scroll down/up', () => {

    // Step 1: Open BSTI site
    cy.visit('https://bsti.orangebd.com/')
    cy.viewport(1366, 768)
    cy.wait(5000)

    // Step 2: Click About menu
    cy.contains('About', { timeout: 10000 })
      .should('be.visible')
      .click()

    cy.wait(3000)

    // Step 3: Click Home icon
    cy.get('a, button')
      .find('svg')          // usually home icon is SVG
      .first()
      .click({ force: true })

    // Verify Home page loaded
    cy.url().should('eq', 'https://bsti.orangebd.com/')

    cy.wait(2000)

    // Step 4: Scroll down
    cy.scrollTo('bottom', { duration: 2000 })

    cy.wait(2000)

    // Step 5: Scroll up
    cy.scrollTo('top', { duration: 2000 })
  })
})
