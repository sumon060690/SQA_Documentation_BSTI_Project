Cypress.Commands.add('loginBSTI', () => {
  cy.visit('/')
  cy.get('input[type="email"]', { timeout: 30000 })
    .type('plabon@orangebd.com', { delay: 150 })
  cy.get('input[type="password"]')
    .type('Aranya1234', { delay: 150, log: false })
  cy.contains('button', 'Sign In').click()
  cy.contains('Orangebd', { timeout: 30000 }).should('be.visible')
})
