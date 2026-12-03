describe('Testes Funcionais - Tarefa (Cadastro, Edição e Exclusão)', () => {
  const BASE_URL = 'http://localhost:3000';
  const ID_PROJETO = '1';

  const tituloInicial = 'Tarefa Funcional Cypress';
  const tituloEditado = 'Tarefa Funcional Editada Cypress';

  it('CT-01: Deve cadastrar tarefa válida e exibir mensagem de sucesso', () => {
    cy.visit(`${BASE_URL}/cadastro-tarefa?idProjeto=${ID_PROJETO}`);
    cy.get('#inputTituloTarefa').type(tituloInicial);
    cy.get('#selectFaseTarefa').find('option').eq(1).invoke('val').then((primeiraFaseValida) => {
      cy.get('#selectFaseTarefa').select(primeiraFaseValida);
    });
    cy.get('#inputDescricaoTarefa').type('Criada no teste funcional com Cypress.');
    cy.contains('button', 'Salvar').click();

    cy.contains('Tarefa cadastrada com sucesso!').should('be.visible');
  });

  it('CT-02: Deve exibir mensagem de erro quando o título estiver em branco', () => {
    cy.visit(`${BASE_URL}/cadastro-tarefa?idProjeto=${ID_PROJETO}`);
    cy.get('#inputTituloTarefa').type('   ');
    cy.get('#selectFaseTarefa').find('option').eq(1).invoke('val').then((primeiraFaseValida) => {
      if (primeiraFaseValida) {
        cy.get('#selectFaseTarefa').select(primeiraFaseValida);
      }
    });
    cy.contains('button', 'Salvar').click();

    cy.contains('O título da tarefa é obrigatório.').should('be.visible');
  });

  it('CT-03: Deve exibir mensagem de erro quando nenhuma fase for selecionada', () => {
    cy.visit(`${BASE_URL}/cadastro-tarefa?idProjeto=${ID_PROJETO}`);
    cy.get('#inputTituloTarefa').type('Tarefa Sem Fase');
    cy.contains('button', 'Salvar').click();

    cy.contains('Selecione uma fase para a tarefa.').should('be.visible');
  });

  it('CT-04: Deve exibir mensagem de erro ao tentar salvar data limite no passado', () => {
    cy.visit(`${BASE_URL}/cadastro-tarefa?idProjeto=${ID_PROJETO}`);
    cy.get('#inputTituloTarefa').type('Tarefa Data Passada');
    cy.get('#selectFaseTarefa').find('option').eq(1).invoke('val').then((primeiraFaseValida) => {
      if (primeiraFaseValida) {
        cy.get('#selectFaseTarefa').select(primeiraFaseValida);
      }
    });

    const ontem = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const pad = (n) => String(n).padStart(2, '0');
    const dataFormatada =
      `${ontem.getFullYear()}-${pad(ontem.getMonth() + 1)}-${pad(ontem.getDate())}` +
      `T${pad(ontem.getHours())}:${pad(ontem.getMinutes())}`;

    cy.get('#inputDataLimiteTarefa').type(dataFormatada);
    cy.contains('button', 'Salvar').click();

    cy.get('.toast-error, [role="alert"], .Toastify__toast--error').should('be.visible');
  });

  it('CT-05: Deve editar tarefa existente e exibir mensagem de atualização', () => {
    cy.visit(`${BASE_URL}/perfil-projeto/${ID_PROJETO}`);
    cy.contains('strong', tituloInicial).click();
    cy.contains('button', 'Editar Tarefa').click();
    cy.get('#inputTituloTarefa').clear().type(tituloEditado);
    cy.contains('button', 'Salvar').click();

    cy.contains('Tarefa atualizada com sucesso!').should('be.visible');
  });

  it('CT-06: Deve excluir a tarefa e exibir mensagem de exclusão', () => {
    cy.visit(`${BASE_URL}/perfil-projeto/${ID_PROJETO}`);
    cy.contains('strong', tituloEditado)
      .closest('.card')
      .find('button[aria-label="excluir tarefa"]')
      .click();
    cy.get('[role="dialog"]').contains('button', 'Excluir').click();

    cy.contains('Tarefa excluída com sucesso!').should('be.visible');
  });
});