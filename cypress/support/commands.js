// commands.js: custom commands globais que orquestram fluxos cross-feature do SauceDemo
import LoginPage from '../pages/LoginPage'
import InventoryPage from '../pages/InventoryPage'

const loginPage = new LoginPage()
const inventoryPage = new InventoryPage()

// Realiza login completo a partir da página raiz
Cypress.Commands.add('login', (username, password) => {
  loginPage.visit().fillUsername(username).fillPassword(password).submit()
})

// Atalho de login com o usuário padrão (standard_user)
Cypress.Commands.add('loginAsStandard', () => {
  cy.login('standard_user', 'secret_sauce')
})

// Adiciona um produto ao carrinho pelo nome, estando na tela de inventário
Cypress.Commands.add('addToCart', (productName) => {
  inventoryPage.addToCartByName(productName)
})

// Remove todos os itens presentes no carrinho via UI
Cypress.Commands.add('clearCart', () => {
  cy.visit('/cart.html')
  cy.get('body').then(($body) => {
    if ($body.find('[data-test^="remove"]').length > 0) {
      cy.get('[data-test^="remove"]').each(($btn) => {
        cy.wrap($btn).click()
      })
    }
  })
})

// Abre menu lateral, aguarda link de logout visível, clica e valida retorno à raiz
Cypress.Commands.add('logout', () => {
  cy.get('#react-burger-menu-btn').click()
  cy.get('#logout_sidebar_link').should('be.visible').click()
  cy.url().should('eq', `${Cypress.config('baseUrl')}/`)
})

// Busca credenciais em fixtures/users.json pela chave e executa o fluxo de login completo
Cypress.Commands.add('loginWithFixture', (userKey) => {
  cy.fixture('users').then((users) => {
    const { username, password } = users[userKey]
    cy.visit('/')
    cy.window().then((win) => win.localStorage.clear())
    cy.visit('/')
    loginPage.fillUsername(username).fillPassword(password).submit()
  })
})
