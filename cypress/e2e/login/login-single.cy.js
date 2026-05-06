// login-single.cy.js: testa o login de uma conta específica passada via --env user=nome_do_usuario
import LoginPage from '../../pages/LoginPage'
import InventoryPage from '../../pages/InventoryPage'

const loginPage = new LoginPage()
const inventoryPage = new InventoryPage()

const userKey = Cypress.env('user')

describe('Login — conta específica via parâmetro', () => {
  context('quando --env user está definido', () => {
    if (!userKey) return

    it('deve realizar login e acessar o inventário com sucesso', () => {
      cy.loginWithFixture(userKey)
      cy.url().should('include', '/inventory')
      inventoryPage.getTitle().should('have.text', 'Products')
    })
  })

  context('quando --env user não está definido', () => {
    if (userKey) return

    it('deve lançar erro informativo', () => {
      throw new Error(
        "Parâmetro 'user' não informado. Execute com --env user=nome_do_usuario"
      )
    })
  })
})
