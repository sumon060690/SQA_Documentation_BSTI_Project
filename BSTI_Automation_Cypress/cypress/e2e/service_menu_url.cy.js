describe('BSTI Service Navigation URL Validation Test', () => {

  it('Should FAIL if Service URL does not update, PASS only when /service endpoint is present', () => {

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
    cy.contains('Service', { timeout: 10000 })
      .should('be.visible')
      .click()
    cy.wait(2000)

       // Step 6: Scroll down
    cy.scrollTo('bottom', { duration: 5000 })

    // Step 7: Scroll up
    cy.scrollTo('top', { duration: 5000 })

    // Step 4: STRICT URL ASSERTION
    // ✅ Pass only if URL becomes /service
    // ❌ Fail if base URL remains

    cy.url().should('eq', 'https://bsti.orangebd.com/service')

  })

})
