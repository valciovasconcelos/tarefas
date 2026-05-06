# Sistema de Gestão de Tarefas

Este projeto é uma aplicação em TypeScript para gerenciar as tarefas e projetos de uma equipe de desenvolvimento, implementada como parte de um exercício de Programação Orientada a Objetos (POO).

## Funcionalidades Implementadas

O sistema atende aos seguintes requisitos propostos no exercício:
- **Adicionar novas tarefas** ao sistema usando a classe `Tarefa`.
- **Atualizar o status** de tarefas já existentes (com tratamento de erro em caso de IDs não encontrados).
- **Consultar tarefas** relacionadas a um projeto específico.

## Estrutura do Código

O código foi construído no arquivo `sistema.ts` contendo:
- **`Tarefa`**: Classe responsável por definir a estrutura de uma tarefa, contendo as propriedades `id`, `descricao`, `status` e `projeto`.
- **`GestorTarefas`**: Classe que armazena (usando encapsulamento com `private`) e gerencia a lista de tarefas através do array `tarefas`. Ela expõe os métodos `adicionarTarefa()`, `atualizarStatus()` e `consultarTarefasPorProjeto()`.
- **`testarSistema()`**: Função de teste que cria as instâncias das tarefas, adiciona-as ao gerenciador e realiza as operações requisitadas para validar o comportamento da aplicação.

## Como Executar

### Pré-requisitos
Certifique-se de ter o Node.js e o TypeScript instalados no seu ambiente. Caso não tenha o TypeScript instalado globalmente, o comando `npx ts-node` fará a execução de forma transparente.

### Passo a Passo
1. Abra o terminal na pasta raiz deste projeto (`c:\Users\Unifan\Downloads\at4`).
2. Para compilar e executar o código diretamente em memória com `ts-node`, digite:
   ```bash
   npx ts-node sistema.ts
   ```
3. Alternativamente, caso queira gerar os arquivos JavaScript primeiro, utilize o compilador do TypeScript:
   ```bash
   npx tsc sistema.ts
   node sistema.js
   ```

## Testes Realizados

Ao executar o programa, a função `testarSistema()` invocará as seguintes validações no console:
1. **Adição**: A criação e inserção de 4 tarefas distintas que pertencem a dois projetos ("App Mobile" e "Backend Integrado").
2. **Atualização Bem-sucedida**: A alteração correta do status das tarefas de IDs 1 e 3.
3. **Tratamento de Erro na Atualização**: Uma tentativa de atualizar uma tarefa de ID 99 (inexistente), o que gera uma mensagem de erro controlada, sem quebrar a execução.
4. **Consulta**: Listagem correta apenas das tarefas que estão sob o guarda-chuva do projeto "App Mobile".
5. **Tratamento de Erro na Consulta**: Busca de tarefas por um projeto que não existe ("Projeto X"), o que exibe um aviso (warning) detalhado no console e retorna um array vazio.
