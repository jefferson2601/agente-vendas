// dashboard.js - Funcionalidade do Dashboard

// Configurações
const CONFIG = {
    API_URL: 'http://127.0.0.1:8001',
    EMPRESA_ID: 'b2Bu6QNrxMT9bP88Miip', // ID da clínica
};

// Elementos DOM
const empresaNome = document.getElementById('empresa-nome');
const empresaId = document.getElementById('empresa-id');
const totalConversas = document.getElementById('total-conversas');
const conversasAtivas = document.getElementById('conversas-ativas');
const agendamentos = document.getElementById('agendamentos');
const taxaConversao = document.getElementById('taxa-conversao');
const conversasList = document.getElementById('conversas-list');
const refreshBtn = document.getElementById('refresh-btn');
const conversaModal = document.getElementById('conversa-modal');
const modalBody = document.getElementById('modal-body');

// ========== EVENTOS ==========

// Atualizar ao carregar
document.addEventListener('DOMContentLoaded', () => {
    carregarDados();
});

// Botão de atualizar
refreshBtn.addEventListener('click', () => {
    carregarDados();
});

// Fechar modal
document.querySelector('.close-modal').addEventListener('click', () => {
    conversaModal.classList.add('hidden');
});

// Fechar modal ao clicar fora
conversaModal.addEventListener('click', (e) => {
    if (e.target === conversaModal) {
        conversaModal.classList.add('hidden');
    }
});

// ========== FUNÇÕES PRINCIPAIS ==========

async function carregarDados() {
    try {
        // Buscar dados da empresa
        await carregarEmpresa();
        
        // Buscar conversas
        await carregarConversas();
        
    } catch (error) {
        console.error('Erro ao carregar dados:', error);
        mostrarErro('Erro ao carregar dados. Verifique se o servidor está rodando.');
    }
}

async function carregarEmpresa() {
    try {
        const response = await fetch(`${CONFIG.API_URL}/empresa/${CONFIG.EMPRESA_ID}`);
        const data = await response.json();
        
        if (data) {
            empresaNome.textContent = data.nome;
            empresaId.textContent = `ID: ${CONFIG.EMPRESA_ID}`;
        }
    } catch (error) {
        console.error('Erro ao carregar empresa:', error);
        empresaNome.textContent = 'Erro ao carregar';
    }
}

async function carregarConversas() {
    try {
        conversasList.innerHTML = '<div class="loading">Carregando conversas...</div>';
        
        const response = await fetch(`${CONFIG.API_URL}/conversas/${CONFIG.EMPRESA_ID}`);
        const data = await response.json();
        
        if (data.success && data.conversas) {
            const conversas = data.conversas;
            
            // Atualizar estatísticas
            atualizarEstatisticas(conversas);
            
            // Renderizar lista de conversas
            renderizarConversas(conversas);
        } else {
            conversasList.innerHTML = '<div class="empty-state"><h3>📭 Nenhuma conversa ainda</h3><p>Aguardando os primeiros leads...</p></div>';
        }
        
    } catch (error) {
        console.error('Erro ao carregar conversas:', error);
        conversasList.innerHTML = '<div class="empty-state"><h3>❌ Erro ao carregar</h3><p>Verifique se o servidor está rodando</p></div>';
    }
}

function atualizarEstatisticas(conversas) {
    const total = conversas.length;
    const ativas = conversas.filter(c => c.status === 'ativa').length;
    const agendamentosCount = conversas.filter(c => c.status === 'agendamento_realizado').length;
    const taxa = total > 0 ? Math.round((agendamentosCount / total) * 100) : 0;
    
    totalConversas.textContent = total;
    conversasAtivas.textContent = ativas;
    agendamentos.textContent = agendamentosCount;
    taxaConversao.textContent = `${taxa}%`;
}

function renderizarConversas(conversas) {
    if (conversas.length === 0) {
        conversasList.innerHTML = '<div class="empty-state"><h3>📭 Nenhuma conversa ainda</h3><p>Aguardando os primeiros leads...</p></div>';
        return;
    }
    
    conversasList.innerHTML = '';
    
    conversas.forEach(conversa => {
        const conversaItem = criarItemConversa(conversa);
        conversasList.appendChild(conversaItem);
    });
}

function criarItemConversa(conversa) {
    const item = document.createElement('div');
    item.className = 'conversa-item';
    item.onclick = () => abrirConversa(conversa);
    
    // Nome do lead
    const leadNome = conversa.lead?.nome || 'Lead sem nome';
    const leadTelefone = conversa.lead?.telefone || 'Sem telefone';
    
    // Data de criação
    let dataFormatada = 'Data não disponível';
    if (conversa.criado_em) {
        try {
            // Firebase retorna um objeto com _seconds
            const timestamp = conversa.criado_em._seconds 
                ? new Date(conversa.criado_em._seconds * 1000)
                : new Date(conversa.criado_em);
            
            dataFormatada = timestamp.toLocaleString('pt-BR', {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
        } catch (e) {
            console.error('Erro ao formatar data:', e);
        }
    }
    
    // Status
    const statusClass = conversa.status === 'ativa' ? 'status-ativa' 
                      : conversa.status === 'agendamento_realizado' ? 'status-agendamento'
                      : 'status-finalizada';
    
    const statusTexto = conversa.status === 'ativa' ? 'Em andamento'
                      : conversa.status === 'agendamento_realizado' ? 'Agendado ✓'
                      : 'Finalizada';
    
    // Última mensagem
    const mensagens = conversa.mensagens || [];
    const ultimaMensagem = mensagens.length > 0 
        ? mensagens[mensagens.length - 1].content.substring(0, 100) + '...'
        : 'Sem mensagens';
    
    item.innerHTML = `
        <div class="conversa-header">
            <div class="conversa-lead">${leadNome}</div>
            <span class="conversa-status ${statusClass}">${statusTexto}</span>
        </div>
        <div class="conversa-info">
            📞 ${leadTelefone} • 📅 ${dataFormatada}
        </div>
        <div class="conversa-preview">${ultimaMensagem}</div>
    `;
    
    return item;
}

function abrirConversa(conversa) {
    const mensagens = conversa.mensagens || [];
    
    if (mensagens.length === 0) {
        modalBody.innerHTML = '<div class="empty-state"><p>Nenhuma mensagem nesta conversa ainda.</p></div>';
    } else {
        modalBody.innerHTML = '';
        
        mensagens.forEach(msg => {
            const msgDiv = document.createElement('div');
            msgDiv.className = `modal-message ${msg.role === 'user' ? 'user' : 'bot'}`;
            
            const remetente = msg.role === 'user' ? 'Cliente' : 'IA (Sofia)';
            msgDiv.innerHTML = `
                <strong>${remetente}</strong>
                <div>${msg.content}</div>
            `;
            
            modalBody.appendChild(msgDiv);
        });
    }
    
    conversaModal.classList.remove('hidden');
}

function mostrarErro(mensagem) {
    conversasList.innerHTML = `<div class="empty-state"><h3>❌ Erro</h3><p>${mensagem}</p></div>`;
}

// ========== INICIALIZAÇÃO ==========
console.log('Dashboard carregado!');
console.log('Empresa ID:', CONFIG.EMPRESA_ID);