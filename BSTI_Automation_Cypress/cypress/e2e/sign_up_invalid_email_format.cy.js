describe('BSTI Sign Up - Email Validation', () => {

  Cypress.on('uncaught:exception', () => false)

  beforeEach(() => {
    cy.viewport(1366, 768)
    cy.visit('https://bsti.orangebd.com/')
    cy.wait(5000)

    cy.contains('button', 'Sign Up', { timeout: 10000 })
      .should('be.visible')
      .click()

  })

  it('Email should not accept invalid email format', () => {

    cy.origin('https://bsti-oauth.orangebd.com', () => {

       // Fill input fields slowly
      cy.get('#firstname')
        .type('Md', { delay: 200 })
        .should('have.value', 'Md')

      cy.get('#lastname')
        .type('Sumon', { delay: 200 })
        .should('have.value', 'Sumon')

      cy.get('#phone')
        .type('01784849933', { delay: 200 })
        .should('have.value', '01784849933')

      cy.get('#email')
        .should('be.visible')
        .clear()
        .type('sumon@gmail')

      cy.get('#email')
        .invoke('val')
        .then((email) => {
          const emailRegex =
            /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/

          expect(email).to.not.match(emailRegex)

             // Assert: exact error message
      cy.contains('Invalid email format')
      .should('be.visible')

        })
    })
  })

  it('Email should not allow spaces or missing @ symbol', () => {

    cy.origin('https://bsti-oauth.orangebd.com', () => {

       // Fill input fields slowly
      cy.get('#firstname')
        .type('Md', { delay: 200 })
        .should('have.value', 'Md')

      cy.get('#lastname')
        .type('Sumon', { delay: 200 })
        .should('have.value', 'Sumon')

      cy.get('#phone')
        .type('01784849933', { delay: 200 })
        .should('have.value', '01784849933')

      cy.get('#email')
        .clear()
        .type('sumon gmail.com')

      cy.get('#email')
        .invoke('val')
        .then((email) => {
          expect(email).to.not.include('@')

             // Assert: exact error message
    cy.contains('Invalid email format')
      .should('be.visible')
        })
    })
  })
}) 