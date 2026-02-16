describe('BSTI Website Language Switch Test', () => {

  beforeEach(() => {
    cy.viewport(1366, 768)
    cy.visit('https://bsti.orangebd.com/')
    cy.wait(3000)
  })

  it('Should switch language correctly between English and Bangla', () => {

    // Step 1: Open language dropdo
    cy.get('button, div')
      .contains(/ENG|বাংলা/i)
      .first()
      .click()

    cy.contains('li, button, div', 'ENG')
      .should('be.visible')
      .click()

    cy.wait(3000)

    // Step 5: Assert English text appears
    cy.contains('Application', { timeout: 10000 })
      .should('be.visible')

    cy.contains('Track', { timeout: 10000 })
      .should('be.visible')
  })

})
