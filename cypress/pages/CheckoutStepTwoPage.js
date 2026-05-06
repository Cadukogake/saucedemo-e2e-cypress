// CheckoutStepTwoPage: encapsula as interações da tela de revisão do pedido (passo 2 do checkout)
class CheckoutStepTwoPage {
  getSummaryItems() {
    return cy.get('[data-test="checkout-summary-container"]')
  }

  getTotal() {
    return cy.get('[data-test="total-label"]')
  }

  finish() {
    cy.get('[data-test="finish"]').click()
    return this
  }

  cancel() {
    cy.get('[data-test="cancel"]').click()
    return this
  }
}

export default CheckoutStepTwoPage
