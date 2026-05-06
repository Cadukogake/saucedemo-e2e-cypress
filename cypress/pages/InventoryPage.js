// InventoryPage: encapsula todas as interações da tela de listagem de produtos do SauceDemo
class InventoryPage {
  getTitle() {
    return cy.get('[data-test="title"]')
  }

  getProductList() {
    return cy.get('[data-test="inventory-list"]')
  }

  addToCartByName(productName) {
    cy.get('[data-test="inventory-item-name"]')
      .contains(productName)
      .closest('.inventory_item')
      .find('[data-test^="add-to-cart"]')
      .click()
    return this
  }

  openProduct(productName) {
    cy.get('[data-test="inventory-item-name"]').contains(productName).click()
    return this
  }

  getSortDropdown() {
    return cy.get('[data-test="product-sort-container"]')
  }
}

export default InventoryPage
