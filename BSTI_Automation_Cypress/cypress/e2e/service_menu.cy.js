describe('BSTI Contact to Service Navigation and Scroll Test', () => {

  it('Should click Contact menu, then Service menu and scroll page', () => {

    // Step 1: Open BSTI site
    cy.visit('https://bsti.orangebd.com/')
    cy.viewport(1366, 768)
    cy.wait(5000)

    // Step 2: Click Contact menu
    cy.contains('Contact', { delay: 200, timeout: 10000 })
      .should('be.visible')
      .click()

    cy.wait(3000)

    // Step 3: Click Service menu
    cy.contains('Service', { delay: 200, timeout: 10000 })
      .should('be.visible')
      .click()

    cy.wait(3000)

    // Step 4: Scroll down
    cy.scrollTo('bottom', { duration: 4000 })

    cy.wait(2000)

    // Step 5: Scroll up
    cy.scrollTo('top', { duration: 4000 })
  })
})
