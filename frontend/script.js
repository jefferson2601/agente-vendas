// script.js - Sistema Escalável Multi-Cliente

// Configurações globais
let CONFIG = {
    API_URL: 'http://127.0.0.1:8001',
    EMPRESA_ID: null,
    CLIENTE_CONFIG: null
};

let conversaId = null;

// Elementos DOM
const chatButton = document.getElementById('chat-button');
const chatWidget = document.getElementById('chat-widget');
const closeChat = document.getElementById('close-chat');
const chatInput = document.getElementById('chat-input');
const sendButton = document.getElementById('send-button');
const chatMessages = document.getElementById('chat-messages');
const typingIndicator = document.getElementById('typing-indicator');

// ========== INICIALIZAÇÃO ==========

document.addEventListener('DOMContentLoaded', async () => {
    await inicializarSistema();
});

async function inicializarSistema() {
    try {
        // Pegar o ID do cliente da URL
        const urlParams = new URLSearchParams(window.location.search);
        const clienteId = urlParams.get('cliente') || 'clinica-bella'; // Default
        
        console.log('Carregando configurações do cliente:', clienteId);
        
        // Carregar configurações do cliente
        const config = await carregarConfiguracaoCliente(clienteId);
        
        if (!config) {
            mostrarErro('Cliente não encontrado. Verifique a URL.');
            return;
        }
        
        CONFIG.EMPRESA_ID = config.empresa_id;
        CONFIG.CLIENTE_CONFIG = config;
        
        // Aplicar personalização visual
        aplicarTema(config);
        
        console.log('Sistema inicializado para:', config.nome);
        
    } catch (error) {
        console.error('Erro ao inicializar:', error);
        mostrarErro('Erro ao carregar configurações do cliente.');
    }
}

async function carregarConfiguracaoCliente(clienteId) {
    try {
        const response = await fetch(`clientes/${clienteId}.json`);
        
        if (!response.ok) {
            throw new Error('Configuração não encontrada');
        }
        
        return await response.json();
        
    } catch (error) {
        console.error('Erro ao carregar config:', error);
        return null;
    }
}

function aplicarTema(config) {
    // Aplicar cores do tema
    const root = document.documentElement;
    root.style.setProperty('--cor-primaria', config.tema.cor_primaria);
    root.style.setProperty('--cor-secundaria', config.tema.cor_secundaria);
    
    // Aplicar fundo
    document.body.style.background = config.tema.cor_fundo;
    
    // Aplicar gradiente nos botões e header
    const gradiente = `linear-gradient(135deg, ${config.tema.cor_primaria} 0%, ${config.tema.cor_secundaria} 100%)`;
    
    chatButton.style.background = gradiente;
    document.querySelector('.chat-header').style.background = gradiente;
    
    // Atualizar nome da empresa no header
    document.querySelector('.chat-header h3').textContent = config.nome;
    
    // Atualizar avatar
    document.querySelectorAll('.avatar').forEach(el => {
        el.textContent = config.avatar;
    });
    
    document.querySelectorAll('.message-avatar').forEach(el => {
        if (el.textContent === 'CB') {
            el.textContent = config.avatar;
        }
    });
    
    // Atualizar mensagem de boas-vindas
    const boasVindas = document.querySelector('.bot-message .message-content');
    boasVindas.innerHTML = `
        <p>${config.mensagem_boas_vindas.titulo}</p>
        <p>${config.mensagem_boas_vindas.subtitulo}</p>
    `;
    
    // Se tiver logo, substituir avatar
    if (config.logo) {
        document.querySelectorAll('.avatar').forEach(el => {
            el.style.backgroundImage = `url(${config.logo})`;
            el.style.backgroundSize = 'cover';
            el.textContent = '';
        });
    }
}

// ========== EVENTOS ==========

chatButton.addEventListener('click', () => {
    chatWidget.classList.remove('hidden');
    chatButton.style.display = 'none';
    chatInput.focus();
    
    if (!conversaId) {
        iniciarConversa();
    }
});

closeChat.addEventListener('click', () => {
    chatWidget.classList.add('hidden');
    chatButton.style.display = 'flex';
});

sendButton.addEventListener('click', enviarMensagem);

chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        enviarMensagem();
    }
});

// ========== FUNÇÕES DE CHAT ==========

async function iniciarConversa() {
    try {
        const response = await fetch(`${CONFIG.API_URL}/conversa/iniciar?empresa_id=${CONFIG.EMPRESA_ID}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                nome: null,
                telefone: null,
                email: null,
                origem: 'widget_web'
            })
        });

        const data = await response.json();
        
        if (data.success) {
            conversaId = data.conversa_id;
            console.log('Conversa iniciada:', conversaId);
        }
    } catch (error) {
        console.error('Erro ao iniciar conversa:', error);
        mostrarMensagemErro('Não foi possível conectar. Tente novamente.');
    }
}

async function enviarMensagem() {
    const mensagem = chatInput.value.trim();
    
    if (!mensagem) return;
    
    if (!conversaId) {
        mostrarMensagemErro('Aguarde, iniciando conversa...');
        await iniciarConversa();
        return;
    }
    
    chatInput.value = '';
    adicionarMensagem(mensagem, 'user');
    mostrarDigitando(true);
    
    try {
        const response = await fetch(`${CONFIG.API_URL}/chat/mensagem`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                conversa_id: conversaId,
                mensagem: mensagem
            })
        });

        const data = await response.json();
        
        mostrarDigitando(false);
        
        if (data.resposta) {
            adicionarMensagem(data.resposta, 'bot');
        } else {
            mostrarMensagemErro('Desculpe, não consegui processar sua mensagem.');
        }
        
    } catch (error) {
        mostrarDigitando(false);
        console.error('Erro ao enviar mensagem:', error);
        mostrarMensagemErro('Erro ao enviar mensagem. Tente novamente.');
    }
}

function adicionarMensagem(texto, tipo) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${tipo === 'user' ? 'user-message' : 'bot-message'}`;
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = tipo === 'user' ? 'VC' : CONFIG.CLIENTE_CONFIG.avatar;
    
    const content = document.createElement('div');
    content.className = 'message-content';
    
    const paragrafos = texto.split('\n').filter(p => p.trim());
    paragrafos.forEach(paragrafo => {
        const p = document.createElement('p');
        p.textContent = paragrafo;
        content.appendChild(p);
    });
    
    messageDiv.appendChild(avatar);
    messageDiv.appendChild(content);
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function mostrarDigitando(mostrar) {
    if (mostrar) {
        typingIndicator.classList.remove('hidden');
        chatMessages.appendChild(typingIndicator);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    } else {
        typingIndicator.classList.add('hidden');
    }
}

function mostrarMensagemErro(mensagem) {
    adicionarMensagem(mensagem, 'bot');
}

function mostrarErro(mensagem) {
    alert(mensagem);
}

console.log('Sistema de chat escalável carregado!');