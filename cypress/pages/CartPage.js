// CartPage: encapsula todas as interações da tela do carrinho de compras do SauceDemo
class CartPage {
  getItems() {
    return cy.get('[data-test="cart-list"]')
  }

  removeByName(productName) {
    cy.get('[data-test="inventory-item-name"]')
      .contains(productName)
      .closest('.cart_item')
      .find('[data-test^="remove"]')
      .click()
    return this
  }

  continueShopping() {
    cy.get('[data-test="continue-shopping"]').click()
    return this
  }

  checkout() {
    cy.get('[data-test="checkout"]').click()
    return this
  }
}

export default CartPage
