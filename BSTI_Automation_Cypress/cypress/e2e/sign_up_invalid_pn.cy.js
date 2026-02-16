describe('BSTI Sign Up - Invalid Mobile Number Validation', () => {

  // Ignore application JS errors
  Cypress.on('uncaught:exception', () => false)

  beforeEach(() => {
    cy.viewport(1366, 768)
    cy.visit('https://bsti.orangebd.com/')
    cy.wait(5000)

    cy.contains('button', 'Sign Up', { timeout: 10000 })
      .should('be.visible')
      .click()
  })

  it('Mobile number should not accept letters or special characters', () => {

    cy.origin('https://bsti-oauth.orangebd.com', () => {

      cy.get('#phone')
        .should('be.visible')
        .clear()
        .type('0178abc@#', { delay: 100 })

      // Assertion: only digits allowed
      cy.get('#phone')
        .invoke('val')
        .should('match', /^[0-9]*$/)
    })
  })

  it('Mobile number should not allow less than 10 digits', () => {

    cy.origin('https://bsti-oauth.orangebd.com', () => {

      cy.get('#phone')
        .clear()
        .type('12345')

      cy.get('#phone')
        .invoke('val')
        .should('not.match', /^[0-9]{10}$/)
    })
  })

  it('Mobile number should not allow more than 10 digits', () => {

    cy.origin('https://bsti-oauth.orangebd.com', () => {

      cy.get('#phone')
        .clear()
        .type('123456789012')

      cy.get('#phone')
        .invoke('val')
        .should('not.match', /^[0-9]{10}$/)
    })
  })

  it('Sign Up button should remain disabled for invalid mobile number', () => {

    cy.origin('https://bsti-oauth.orangebd.com', () => {

      cy.get('#phone')
        .clear()
        .type('abc123')

      cy.contains('button', 'Sign Up')
        .should('be.disabled')
    })
  })

})
