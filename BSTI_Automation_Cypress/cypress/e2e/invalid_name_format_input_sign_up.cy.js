describe('BSTI Sign Up - Name Field Validation', () => {

  // Ignore application JS errors
  Cypress.on('uncaught:exception', () => {
    return false
  })

  beforeEach(() => {
    cy.viewport(1366, 768)
    cy.visit('https://bsti.orangebd.com/')
    cy.wait(5000)

    // Go to Sign Up page
    cy.contains('button', 'Sign Up', { timeout: 10000 })
      .should('be.visible')
      .click()
  })

  it('Should show error when First Name contains numbers or special characters', () => {

    cy.origin('https://bsti-oauth.orangebd.com', () => {

      // First Name with invalid input
      cy.get('#firstname')
        .should('be.visible')
        .type('Md123@', { delay: 150 })

      // Move focus to trigger validation
      cy.get('#lastname').click()

      // Assertion: validation message
      cy.contains('Name should contain only letters', { timeout: 10000 })
        .should('be.visible')
    })
  })

  it('Should show error when Last Name contains numbers or special characters', () => {

    cy.origin('https://bsti-oauth.orangebd.com', () => {

      // Last Name with invalid input
      cy.get('#lastname')
        .should('be.visible')
        .type('Sumon@123', { delay: 150 })

      // Move focus to trigger validation
      cy.get('#firstname').click()

      // Assertion: validation message
      cy.contains('Name should contain only letters', { timeout: 10000 })
        .should('be.visible')
    })
  })
})
