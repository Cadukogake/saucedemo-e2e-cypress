// login-all-accounts.cy.js: testa login e logout de todas as contas em sequência dentro de um único it
import LoginPage from '../../pages/LoginPage'
import InventoryPage from '../../pages/InventoryPage'

const loginPage = new LoginPage()
const inventoryPage = new InventoryPage()

describe('Login — todas as contas', () => {
  it('deve realizar login e logout com sucesso para cada conta', () => {
    cy.fixture('users').then((users) => {
      const userList = Object.values(users)

      cy.wrap(userList).each((user) => {
        cy.visit('/')
        loginPage.fillUsername(user.username).fillPassword(user.password).submit()

        if (user.username === 'locked_out_user') {
          loginPage.getErrorMessage().should('contain', 'locked out')
        } else {
          cy.url().should('include', '/inventory')
          inventoryPage.getTitle().should('have.text', 'Products')
          cy.logout()
          cy.get('[data-test="login-button"]').should('be.visible')
        }
      })
    })
  })
})
