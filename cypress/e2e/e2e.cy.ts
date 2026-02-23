describe('Monitoring app', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  it('display patient list', () => {
    cy.contains('Mario Rossi').should('exist')
  })

  it('navigate to patient details via link', () => {
    cy.contains('h2', 'Mario Rossi')
      .parent()
      .within(() => {
        cy.get('a.details-link').click()
      })

    cy.url().should('include', '#/patient/')
    cy.contains('Mario Rossi').should('exist')
  })
})
describe('Form patient misuration', () => {
  beforeEach(() => {
    cy.visit('/')
    cy.contains('h2', 'Mario Rossi')
      .parent()
      .within(() => {
        cy.get('a.details-link').click()
      })
    cy.contains('Aggiungi nuova misura').should('be.visible')
  })

  it('display form correctly', () => {
    cy.get('form').should('exist')
    cy.get('input#systolic').should('exist')
    cy.get('input#diastolic').should('exist')
    cy.get('input#hr').should('exist')
    cy.get('input#time').should('exist')
    cy.get('button[type=submit]').should('exist')
  })

  it('aggiunge una nuova misura valida', () => {
    cy.get('input#systolic').type('120')
    cy.get('input#diastolic').type('80')
    cy.get('input#hr').type('70')
    cy.get('input#time').type('2025-11-04T09:00')
    cy.get('button[type=submit]').click()

    cy.get('ul li').contains('120/80').should('exist').and('contain.text', '(hr: 70)')
  })
  it('mostra errori se il form non è valido', () => {
    cy.get('button[type=submit]').click()
    cy.contains('Valore sistolica richiesto e positivo').should('exist')
    cy.contains('Valore diastolica richiesto e positivo').should('exist')
    cy.contains('Data/ora richiesta').should('exist')
  })
})
