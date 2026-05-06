// LoginPage: encapsula todas as interações da tela de autenticação do SauceDemo
class LoginPage {
  visit() {
    cy.visit('/')
    return this
  }

  fillUsername(username) {
    cy.get('[data-test="username"]').clear().type(username)
    return this
  }

  fillPassword(password) {
    cy.get('[data-test="password"]').clear().type(password)
    return this
  }

  submit() {
    cy.get('[data-test="login-button"]').click()
    return this
  }

  getErrorMessage() {
    return cy.get('[data-test="error"]')
  }

  openMenu() {
    cy.get('#react-burger-menu-btn').click()
    return this
  }

  logout() {
    cy.get('#logout_sidebar_link').should('be.visible').click()
    return this
  }
}

export default LoginPage
