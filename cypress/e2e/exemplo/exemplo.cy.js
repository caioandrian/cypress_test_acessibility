describe('Exemplo de Teste', { tags: '@accessibility' }, () => {
  beforeEach(() => {
    cy.visit('https://www.random.org/')
    cy.get('#invisible').should('be.visible')

    // Injeta o axe-core para testes de acessibilidade
    cy.injectAxe()
  })

  it('Deve passar na verificação geral de acessibilidade', () => {
    // Executa a verificação de acessibilidade em toda a página
    cy.checkA11y()
  })

  it('Deve ter texto alternativo nas imagens', () => {
    // Verifica se todas as imagens têm texto alternativo
    cy.get('img').each(($img) => {
      cy.wrap($img).should('have.attr', 'alt')
    })
  })

  it('Deve ser possível navegar usando o teclado', () => {
    cy.get('body').type('{tab}')
    cy.focused().should('exist')
      .type('{tab}')
    cy.focused().should('exist')
  })

  it('Deve ter cabeçalhos em ordem lógica', () => {
    // Verifica se os cabeçalhos seguem uma hierarquia correta
    cy.checkA11y('h1, h2, h3, h4, h5, h6', {
      runOnly: ['empty-heading', 'heading-order']
    })
  })

  it('Deve ter contraste de cores adequado', () => {
    // Verifica se o contraste de cores está adequado para leitura
    cy.checkA11y(null, {
      runOnly: ['color-contrast']
    })
  })

  // it('Deve ter formulários acessíveis', () => {
  //   // Navega até a página de exemplo com formulário
  //   cy.visit('https://example.cypress.io/commands/actions')

  //   // Verifica se os campos do formulário têm labels associados
  //   cy.get('input, select, textarea').each(($el) => {
  //     cy.wrap($el).should('have.attr', 'id')
  //     const id = $el.attr('id')
  //     cy.get(`label[for="${id}"]`).should('exist')
  //   })

  //   // Verifica se os campos obrigatórios estão marcados
  //   cy.get('[required]').each(($el) => {
  //     cy.wrap($el).should('have.attr', 'aria-required', 'true')
  //   })
  // })

  it('Deve ter landmarks e regiões bem definidas', () => {
    // Verifica se a página tem as principais landmarks
    cy.get('header').should('exist')
    cy.get('main').should('exist')
    cy.get('nav').should('exist')
    cy.get('footer').should('exist')

    // Verifica se as landmarks têm roles apropriados
    cy.get('header').should('have.attr', 'role', 'banner')
    cy.get('nav').should('have.attr', 'role', 'navigation')
    cy.get('main').should('have.attr', 'role', 'main')
    cy.get('footer').should('have.attr', 'role', 'contentinfo')
  })

  it('Deve ter links acessíveis', () => {
    // Verifica se os links têm texto descritivo
    cy.get('a').each(($link) => {
      // Verifica se o link tem texto ou aria-label
      cy.wrap($link).then($el => {
        expect(
          $el.text().trim() !== '' || 
          $el.attr('aria-label') !== undefined ||
          $el.find('img[alt]').length > 0
        ).to.be.true
      })
    })

    // Verifica se links que abrem em nova janela têm aviso
    cy.get('a[target="_blank"]').each(($link) => {
      cy.wrap($link).should('have.attr', 'aria-label')
        .and('include', 'abre em nova janela')
    })
  })

  it('Deve ter skip links para navegação', () => {
    // Verifica se existe skip link para o conteúdo principal
    cy.get('a[href="/"]')
      .should('exist')

    // Verifica se o skip link fica visível ao receber foco
    cy.get('a[href="/"]')
      .focus()
      .should('be.visible')
  })

})