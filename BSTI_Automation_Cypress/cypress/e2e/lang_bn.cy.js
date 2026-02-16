describe('BSTI Website Language Switch Test', () => {

  beforeEach(() => {
    cy.viewport(1366, 768)
    cy.visit('https://bsti.orangebd.com/')
    cy.wait(4000)
  })

  it('Should switch language to Bangla and scroll down & up properly', () => {

    // Step 1: Open language dropdown
    cy.get('button, div')
      .contains(/ENG|বাংলা/i)
      .first()
      .should('be.visible')
      .click()

    // Step 2: Select Bangla
    cy.contains('li, button, div', 'বাংলা')
      .should('be.visible')
      .click()

    cy.wait(4000)

    // Step 3: Assert Bangla texts (Top content)
    cy.contains('আবেদন', { timeout: 10000 })
      .should('be.visible')

    cy.contains('ট্র্যাক', { timeout: 10000 })
      .should('be.visible')

      // Check a unique element on citizen page (update selector if needed)
cy.contains('Citizen', { timeout: 30000 }).should('be.visible')

 // Step 5: Navigate to Services module
    cy.contains('a', 'Services', { timeout: 15000 }).click()
    cy.wait(3000);

    // Step 6: Expand CM Wing
    cy.contains('div', 'Certification Marks (CM) Wing', { timeout: 15000 }).click()
    cy.wait(3000);

  
  })

})
