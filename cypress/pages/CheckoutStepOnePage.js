// CheckoutStepOnePage: encapsula as interações do formulário de informações do comprador (passo 1 do checkout)
class CheckoutStepOnePage {
  fillFirstName(value) {
    cy.get('[data-test="firstName"]').clear().type(value)
    return this
  }

  fillLastName(value) {
    cy.get('[data-test="lastName"]').clear().type(value)
    return this
  }

  fillZipCode(value) {
    cy.get('[data-test="postalCode"]').clear().type(value)
    return this
  }

  continue() {
    cy.get('[data-test="continue"]').click()
    return this
  }

  cancel() {
    cy.get('[data-test="cancel"]').click()
    return this
  }
}

export default CheckoutStepOnePage
