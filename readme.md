# 🤖 Agente de Vendas IA

Sistema completo de atendimento e vendas automatizado com Inteligência Artificial. Qualifica leads, quebra objeções e fecha agendamentos 24/7.

![Status](https://img.shields.io/badge/status-funcional-success)
![Python](https://img.shields.io/badge/python-3.9+-blue)
![License](https://img.shields.io/badge/license-MIT-green)

---

## 📋 Índice

- [Sobre o Projeto](#sobre-o-projeto)
- [Funcionalidades](#funcionalidades)
- [Tecnologias](#tecnologias)
- [Instalação](#instalação)
- [Configuração](#configuração)
- [Como Usar](#como-usar)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Nichos Disponíveis](#nichos-disponíveis)
- [Monetização](#monetização)
- [Roadmap](#roadmap)

---

## 🎯 Sobre o Projeto

O **Agente de Vendas IA** é um SDR (Sales Development Representative) digital que:

- ✅ Atende clientes em tempo real via chat
- ✅ Qualifica o interesse do lead
- ✅ Quebra objeções automaticamente
- ✅ Agenda visitas/avaliações
- ✅ Salva tudo no banco de dados
- ✅ Fornece dashboard para análise

**Perfeito para:** Clínicas de estética, academias, restaurantes, consultórios, e qualquer negócio local.

---

## 🚀 Funcionalidades

### Widget de Chat (Frontend)
- Interface moderna e responsiva
- Botão flutuante personalizável
- Indicador de digitação
- Histórico de conversas
- 100% funcional sem recarregar página

### Backend (API REST)
- Servidor FastAPI profissional
- Integração com OpenAI GPT-4o-mini
- Banco de dados Firebase Firestore
- Sistema de prompts personalizados por nicho
- Memória de conversa

### Dashboard Administrativo
- Visualização de todas as conversas
- Estatísticas em tempo real
- Taxa de conversão
- Histórico completo de mensagens
- Identificação de leads quentes

---

## 🛠️ Tecnologias

### Backend
- **Python 3.9+**
- **FastAPI** - Framework web moderno
- **OpenAI API** - GPT-4o-mini para IA
- **Firebase Admin SDK** - Banco de dados
- **Uvicorn** - Servidor ASGI

### Frontend
- **HTML5/CSS3/JavaScript** puro
- **Fetch API** para comunicação
- Design responsivo

### Banco de Dados
- **Firebase Firestore** - NoSQL em nuvem

---

## 📦 Instalação

### Pré-requisitos
- Python 3.9 ou superior
- Conta Google (para Firebase)
- Conta OpenAI (API Key)
- Git (opcional)

### Passo 1: Clonar/Baixar o Projeto
```bash
git clone <seu-repositorio>
cd agente-vendas-ia
```

### Passo 2: Criar Ambiente Virtual
```bash
# Windows (Git Bash)
python -m venv venv
source venv/Scripts/activate

# Linux/Mac
python3 -m venv venv
source venv/bin/activate
```

### Passo 3: Instalar Dependências
```bash
pip install -r requirements.txt
```

---

## ⚙️ Configuração

### 1. Configurar Firebase

1. Acesse [Firebase Console](https://console.firebase.google.com/)
2. Crie um novo projeto
3. Ative o **Firestore Database**
4. Vá em **Configurações do Projeto** → **Contas de Serviço**
5. Clique em **Gerar Nova Chave Privada**
6. Salve o arquivo JSON como `config/firebase-credentials.json`

### 2. Configurar OpenAI

1. Acesse [OpenAI Platform](https://platform.openai.com/)
2. Crie uma API Key
3. Copie a chave

### 3. Configurar Variáveis de Ambiente

Edite o arquivo `.env` na raiz:
```env
# OpenAI
OPENAI_API_KEY=sk-proj-sua-chave-aqui

# Firebase
FIREBASE_CREDENTIALS=config/firebase-credentials.json

# Configurações
ENVIRONMENT=development
PORT=8001
```

### 4. Criar Índice no Firebase

Após rodar o backend pela primeira vez, o Firebase vai pedir para criar um índice. Clique no link fornecido e aguarde a criação (2-5 minutos).

---

## 🎮 Como Usar

### Iniciar o Backend
```bash
cd backend
uvicorn main:app --host 127.0.0.1 --port 8001
```

O servidor estará disponível em: `http://127.0.0.1:8001`

### Abrir o Widget de Chat

1. Abra o arquivo `frontend/index.html` no navegador
2. Ou use **Live Server** no VSCode

### Abrir o Dashboard

1. Abra o arquivo `frontend/dashboard.html` no navegador
2. Veja as conversas em tempo real

---

## 📂 Estrutura do Projeto
```
agente-vendas-ia/
├── backend/
│   ├── main.py              # Servidor FastAPI
│   ├── ai_engine.py         # Motor da IA (OpenAI)
│   ├── database.py          # Gerenciador Firebase
│   ├── models.py            # Modelos de dados
│   └── prompts.py           # Prompts por nicho
├── frontend/
│   ├── index.html           # Widget de chat
│   ├── style.css            # Estilos do chat
│   ├── script.js            # Lógica do chat
│   ├── dashboard.html       # Dashboard admin
│   ├── dashboard.css        # Estilos dashboard
│   └── dashboard.js         # Lógica dashboard
├── config/
│   └── firebase-credentials.json  # Credenciais Firebase
├── .env                     # Variáveis de ambiente
├── requirements.txt         # Dependências Python
└── README.md               # Este arquivo
```

---

## 🎭 Nichos Disponíveis

### 1. Clínica de Estética

**Personagem:** Sofia - Consultora de vendas  
**Foco:** Harmonização facial, botox, preenchimento  
**Objetivo:** Agendar avaliação presencial

### 2. Academia/Fitness

**Personagem:** Carlos - Consultor fitness  
**Foco:** Musculação, CrossFit, Pilates  
**Objetivo:** Fechar matrícula ou aula experimental

### 3. Restaurante

**Personagem:** Marina - Atendente  
**Foco:** Reservas e delivery  
**Objetivo:** Confirmar reserva ou pedido

---

## 💡 Como Adicionar Novo Nicho

Edite o arquivo `backend/prompts.py`:
```python
PROMPTS_POR_NICHO = {
    "seu_nicho": {
        "nome": "Nome do Nicho",
        "system_prompt": """
        Você é [NOME], [FUNÇÃO].
        
        **SUA MISSÃO**: [Objetivo claro]
        
        **INFORMAÇÕES**:
        - Nome: {nome_empresa}
        - Serviços: {servicos}
        
        **REGRAS**:
        1. [Regra 1]
        2. [Regra 2]
        
        **TOM**: [Descrição do tom]
        """,
        "servicos_exemplo": ["Serviço 1", "Serviço 2"],
    }
}
```

---

## 💰 Monetização

### Modelo de Precificação Sugerido

| Plano | Preço/mês | Conversas | Suporte |
|-------|-----------|-----------|---------|
| **Básico** | R$ 497 | Até 500 | Email |
| **Profissional** | R$ 997 | Até 2000 | WhatsApp |
| **Enterprise** | R$ 1.997 | Ilimitado | Prioritário |

### Custos Operacionais (por cliente)

- **OpenAI API:** ~R$ 50-150/mês (dependendo do volume)
- **Firebase:** Grátis até 50k reads/dia
- **Hospedagem:** R$ 0-50/mês (Vercel/Railway)

**Margem de lucro:** 70-90%

### Argumentos de Venda

✅ "Atende leads 24/7, inclusive madrugada e finais de semana"  
✅ "Qualifica automaticamente, economiza tempo da equipe"  
✅ "Nunca perde um lead por demora no atendimento"  
✅ "Custo de 1 recepcionista = 5-10 clientes com IA"

---

## 🗺️ Roadmap

### ✅ Fase 1 - MVP (Concluído)
- [x] Backend FastAPI
- [x] Integração OpenAI
- [x] Firebase Firestore
- [x] Widget de chat funcional
- [x] Dashboard administrativo
- [x] Sistema multi-nicho

### 🚧 Fase 2 - Melhorias
- [ ] Captura automática de nome/telefone
- [ ] Notificação WhatsApp para agendamentos
- [ ] Personalização de cores/logo
- [ ] Exportar conversas (CSV/PDF)

### 🔮 Fase 3 - Avançado
- [ ] Integração com WhatsApp Business API
- [ ] Integração com Google Calendar
- [ ] Analytics avançado (funil de vendas)
- [ ] Multi-idiomas
- [ ] Sistema de CRM integrado

---

## 🐛 Troubleshooting

### Erro: "No module named 'backend'"
**Solução:** Execute sempre de dentro da pasta `backend/`

### Erro: "FileNotFoundError: firebase-credentials.json"
**Solução:** Verifique se o arquivo está em `config/firebase-credentials.json`

### Erro: "The query requires an index"
**Solução:** Clique no link fornecido e crie o índice no Firebase

### Chat não envia mensagens
**Solução:** Verifique se o backend está rodando na porta 8001

---

## 📞 Suporte

Para dúvidas ou suporte:
- 📧 Email: jefferson260114@gmail.com
- 💬 WhatsApp: +55 98 98509-3657

---

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

---

## 🙏 Agradecimentos

- OpenAI pela API
- Firebase pelo banco de dados
- FastAPI pela framework incrível

---

**Feito com ❤️ e IA**