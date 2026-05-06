# Como adicionar specs de teste

## Convenção de nomes

Crie arquivos com o padrão `<feature>.cy.js` dentro desta pasta ou em subpastas:

```
cypress/e2e/
  login.cy.js
  inventory.cy.js
  cart.cy.js
  checkout.cy.js
```

## Importando Page Objects

```js
import LoginPage from '../pages/LoginPage'
import InventoryPage from '../pages/InventoryPage'

const loginPage = new LoginPage()
const inventoryPage = new InventoryPage()
```

## Usando fixtures

```js
beforeEach(() => {
  cy.fixture('users').as('users')
  cy.fixture('products').as('products')
})

it('faz login como standard_user', function () {
  cy.login(this.users.standard_user.username, this.users.standard_user.password)
})
```

## Usando custom commands

```js
// Login completo
cy.login('standard_user', 'secret_sauce')

// Atalho para o usuário padrão
cy.loginAsStandard()

// Adiciona produto ao carrinho (deve estar na tela de inventário)
cy.addToCart('Sauce Labs Backpack')

// Limpa todos os itens do carrinho via UI
cy.clearCart()
```

## Exemplo mínimo de spec

```js
import LoginPage from '../pages/LoginPage'
import InventoryPage from '../pages/InventoryPage'

describe('Login', () => {
  const loginPage = new LoginPage()
  const inventoryPage = new InventoryPage()

  it('redireciona para o inventário após login válido', () => {
    loginPage.visit().fillUsername('standard_user').fillPassword('secret_sauce').submit()
    inventoryPage.getTitle().should('have.text', 'Products')
  })

  it('exibe mensagem de erro com credenciais inválidas', () => {
    loginPage.visit().fillUsername('invalid').fillPassword('invalid').submit()
    loginPage.getErrorMessage().should('be.visible')
  })
})
```
