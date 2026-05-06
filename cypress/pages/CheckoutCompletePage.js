// CheckoutCompletePage: encapsula as interações da tela de confirmação de pedido concluído
class CheckoutCompletePage {
  getConfirmationHeader() {
    return cy.get('[data-test="complete-header"]')
  }

  getConfirmationText() {
    return cy.get('[data-test="complete-text"]')
  }

  backHome() {
    cy.get('[data-test="back-to-products"]').click()
    return this
  }
}

export default CheckoutCompletePage
