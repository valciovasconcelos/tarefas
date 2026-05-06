// Classe Tarefa que representa uma tarefa no sistema
export class Tarefa {
    // Propriedades públicas para fácil leitura no console, embora pudessem ser privadas com getters
    public id: number;
    public descricao: string;
    public status: string;
    public projeto: string;

    // Construtor que inicializa todas as propriedades
    constructor(id: number, descricao: string, status: string, projeto: string) {
        this.id = id;
        this.descricao = descricao;
        this.status = status;
        this.projeto = projeto;
    }
}

// Classe GestorTarefas para gerenciar as tarefas da equipe
export class GestorTarefas {
    // Propriedade privada para encapsulamento da lista de tarefas
    private tarefas: Tarefa[] = [];

    // Método para adicionar uma nova tarefa ao sistema
    public adicionarTarefa(tarefa: Tarefa): void {
        this.tarefas.push(tarefa);
        console.log(`Tarefa '${tarefa.descricao}' adicionada com sucesso ao projeto '${tarefa.projeto}'.`);
    }

    // Método para atualizar o status de uma tarefa existente pelo ID
    public atualizarStatus(id: number, status: string): void {
        const tarefaEncontrada = this.tarefas.find(t => t.id === id);
        
        // Tratamento de erro: se a tarefa não existir, exibe uma mensagem de erro
        if (!tarefaEncontrada) {
            console.error(`Erro: Nenhuma tarefa encontrada com o ID ${id}. Atualização cancelada.`);
            return;
        }

        tarefaEncontrada.status = status;
        console.log(`Status da tarefa ID ${id} atualizado para '${status}'.`);
    }

    // Método para consultar as tarefas de um projeto específico
    public consultarTarefasPorProjeto(projeto: string): Tarefa[] {
        const tarefasDoProjeto = this.tarefas.filter(t => t.projeto === projeto);
        
        // Tratamento: se não encontrar tarefas para o projeto, exibe um aviso
        if (tarefasDoProjeto.length === 0) {
            console.warn(`Aviso: Nenhuma tarefa encontrada para o projeto '${projeto}'.`);
        }

        return tarefasDoProjeto;
    }
}

// ==========================================
// Funções para testar o sistema
// ==========================================

function testarSistema(): void {
    console.log("=== Sistema de Gestão de Tarefas ===\n");
    
    const gestor = new GestorTarefas();

    // 1. Função para adicionar tarefas (criando pelo menos 3 instâncias)
    console.log("--- Adicionando Tarefas ---");
    const tarefa1 = new Tarefa(1, "Criar protótipo da tela inicial", "Pendente", "App Mobile");
    const tarefa2 = new Tarefa(2, "Desenvolver API de autenticação", "Em Andamento", "Backend Integrado");
    const tarefa3 = new Tarefa(3, "Ajustar layout do menu", "Pendente", "App Mobile");
    const tarefa4 = new Tarefa(4, "Configurar banco de dados", "Concluída", "Backend Integrado");

    gestor.adicionarTarefa(tarefa1);
    gestor.adicionarTarefa(tarefa2);
    gestor.adicionarTarefa(tarefa3);
    gestor.adicionarTarefa(tarefa4);
    console.log("");

    // 2. Função para atualizar status
    console.log("--- Atualizando Status ---");
    // Atualizando o status de uma tarefa existente
    gestor.atualizarStatus(1, "Em Andamento");
    gestor.atualizarStatus(3, "Concluída");
    
    // Tentativa de atualizar uma tarefa inexistente para validar o tratamento de erros
    gestor.atualizarStatus(99, "Em Andamento");
    console.log("");

    // 3. Função para consultar tarefas por projeto
    console.log("--- Consultando Tarefas por Projeto ---");
    const projetoAlvo = "App Mobile";
    const tarefasAppMobile = gestor.consultarTarefasPorProjeto(projetoAlvo);
    
    console.log(`\nTarefas do projeto '${projetoAlvo}':`);
    tarefasAppMobile.forEach(t => {
        console.log(` - [ID: ${t.id}] ${t.descricao} | Status: ${t.status}`);
    });

    console.log("\nConsultando um projeto inexistente para validar tratamento de retorno:");
    const tarefasVazias = gestor.consultarTarefasPorProjeto("Projeto X");
    console.log("Retorno:", tarefasVazias);
}

// Execução dos testes
testarSistema();
