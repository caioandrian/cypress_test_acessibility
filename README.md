# Testes de Acessibilidade com Cypress

![License](https://img.shields.io/badge/license-MIT-blue)
![Cypress Version](https://img.shields.io/badge/cypress-14.4.1-brightgreen)
![Node Version](https://img.shields.io/badge/node-18.x-brightgreen)
![Axe Core](https://img.shields.io/badge/axe--core-4.10.3-blue)
![Status](https://img.shields.io/badge/status-em%20desenvolvimento-yellow)

Este repositório contém exemplos de testes automatizados de acessibilidade usando Cypress e axe-core. O projeto demonstra como implementar verificações de acessibilidade seguindo as diretrizes WCAG (Web Content Accessibility Guidelines) em uma suíte de testes end-to-end.

## Funcionalidades

- Verificações automáticas de acessibilidade usando axe-core
- Testes específicos para elementos críticos de acessibilidade
- Geração de relatórios detalhados
- Suporte a múltiplos navegadores

## Verificações de Acessibilidade

O projeto inclui testes para:
- Contraste de cores
- Estrutura de cabeçalhos
- Navegação por teclado
- Landmarks e regiões ARIA
- Links acessíveis

## Instalação

```bash
# Clone o repositório
git clone https://github.com/caioandrian/cypress_test_acessibility.git

# Instale as dependências
npm install
```

## Dependências Principais

- Cypress 14.4.1
- axe-core 4.10.3
- cypress-axe 1.6.0

## Estrutura do Projeto

```
cypress/
├── e2e/
│   └── exemplo/
│       └── exemplo.cy.js    # Testes de acessibilidade
├── support/
│   └── e2e.js              # Configurações e comandos
└── reports/                 # Relatórios gerados
```

## Executando os Testes

```bash
# Abre o Cypress Test Runner
npm run cy:open

# Executa todos os testes
npm run test

# Executa testes de acessibilidade
npm run test:a11y

# Executa testes em navegadores específicos
npm run test:a11y:chrome
npm run test:a11y:firefox

# Executa testes e gera relatório
npm run test:report
```

## Detalhes dos Testes de Acessibilidade

### Verificações Automáticas (axe-core)

O projeto utiliza o `cypress-axe` para realizar verificações automáticas de acessibilidade, incluindo:

- **Problemas Críticos**:
  - Contraste de cores inadequado
  - Falta de textos alternativos
  - Falta de labels em formulários
  - Estrutura incorreta de cabeçalhos

- **Problemas Sérios**:
  - Links sem texto descritivo
  - Campos sem labels associados
  - Elementos inacessíveis por teclado
  - Uso incorreto de roles ARIA

### Testes Específicos

Além das verificações automáticas, implementamos testes específicos para:

1. **Navegação por Teclado**:
   - Foco visível
   - Ordem de tabulação lógica
   - Acesso a todos elementos interativos

2. **Landmarks e Regiões**:
   - Presença de header, main, nav e footer
   - Roles ARIA apropriados
   - Estrutura semântica correta

3. **Links e Botões**:
   - Textos descritivos
   - Avisos para links externos
   - Estados focáveis e visíveis

## Requisitos

- Node.js >= 18.0.0
- npm ou yarn
- Navegadores compatíveis:
  - Chrome/Chromium 102+
  - Firefox 91+
  - Edge 102+

## Relatórios

Os relatórios de teste incluem:
- Detalhes de violações de acessibilidade
- Screenshots de elementos problemáticos
- Sugestões de correção
- Níveis de conformidade WCAG

## Licença

Este projeto está sob a licença MIT. Veja o arquivo LICENSE para mais detalhes.